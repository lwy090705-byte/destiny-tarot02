import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { userId, referralCode } = await request.json();

    if (!userId || !referralCode) {
      return NextResponse.json(
        { message: "필수 정보가 부족합니다." },
        { status: 400 }
      );
    }

    // 코드 유효성 검증 (더미 구현 - 실제로는 DB에서 확인)
    // 예: FORTUNE2026 같은 코드 형식 확인
    if (!referralCode.match(/^[A-Z0-9]{8,}$/)) {
      return NextResponse.json(
        { message: "유효하지 않은 코드 형식입니다." },
        { status: 400 }
      );
    }

    // 코드 주인 찾기 (더미 구현)
    // 실제로는 DB에서 해당 코드의 소유자를 조회
    const referrerUserId = await findUserByReferralCode(referralCode);
    
    if (!referrerUserId) {
      return NextResponse.json(
        { message: "존재하지 않는 코드입니다." },
        { status: 404 }
      );
    }

    if (referrerUserId === userId) {
      return NextResponse.json(
        { message: "자기 자신의 코드는 입력할 수 없습니다." },
        { status: 400 }
      );
    }

    // 사용자가 이미 코드를 입력했는지 확인
    const hasAlreadyUsed = await checkIfUserUsedCode(userId);
    if (hasAlreadyUsed) {
      return NextResponse.json(
        { message: "이미 추천인 코드를 입력하셨습니다." },
        { status: 400 }
      );
    }

    // 포인트 지급
    // 입력한 사용자: +10P
    await addPoints(userId, 10);
    
    // 추천인: +30P
    await addPoints(referrerUserId, 30);

    // 코드 사용 기록
    await recordReferralUsage(userId, referralCode);

    return NextResponse.json(
      {
        message: "추천인 코드가 성공적으로 등록되었습니다.",
        pointsEarned: 10,
        referrerPoints: 30,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[v0] Referral code error:", error);
    return NextResponse.json(
      { message: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

// 더미 함수들 - 실제로는 DB와 연동
async function findUserByReferralCode(code: string): Promise<string | null> {
  // localStorage에서 해당 코드의 소유자 조회
  try {
    // 모든 localStorage 키를 확인하여 해당 코드를 찾음
    const keys = Object.keys(localStorage || {});
    for (const key of keys) {
      if (key.startsWith("referralCode_")) {
        const storedCode = localStorage.getItem?.(key);
        if (storedCode === code) {
          // 키에서 userId 추출 (referralCode_user-xxx 형식)
          const userId = key.replace("referralCode_", "");
          return userId;
        }
      }
    }
    return null;
  } catch (error) {
    console.error("[v0] Error finding user by referral code:", error);
    return null;
  }
}

async function checkIfUserUsedCode(userId: string): Promise<boolean> {
  // localStorage에서 사용자의 코드 사용 여부 확인
  try {
    const usedCodeKey = `referralCodeUsed_${userId}`;
    return !!localStorage?.getItem?.(usedCodeKey);
  } catch (error) {
    console.error("[v0] Error checking used code:", error);
    return false;
  }
}

async function addPoints(userId: string, points: number): Promise<void> {
  // localStorage에 포인트 기록
  try {
    const pointsKey = `userPoints_${userId}`;
    const currentPoints = parseInt(localStorage?.getItem?.(pointsKey) || "0");
    localStorage?.setItem?.(pointsKey, String(currentPoints + points));
  } catch (error) {
    console.error("[v0] Failed to add points:", error);
  }
}

async function recordReferralUsage(userId: string, code: string): Promise<void> {
  // localStorage에 코드 사용 기록
  try {
    const usedCodeKey = `referralCodeUsed_${userId}`;
    localStorage?.setItem?.(usedCodeKey, JSON.stringify({ code, timestamp: Date.now() }));
  } catch (error) {
    console.error("[v0] Failed to record referral usage:", error);
  }
}
