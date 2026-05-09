## 지문 인증 설정 가이드

### 개요
포인트 부족 시 나타나는 모달에서 지문 인증을 설정하고, 이를 사용하여 더 안전하게 파이 결제를 진행할 수 있습니다.

### 동작 원리

#### 1. BiometricSetupModal 컴포넌트
- **위치**: `/components/test/biometric-setup-modal.tsx`
- **기능**: 
  - 지문 인증 설정 UI 제공
  - WebAuthn API를 사용한 생체 인증
  - 11개 언어 다국어 지원

#### 2. InsufficientPointsModal 통합
- **위치**: `/components/test/insufficient-points-modal.tsx`
- **기능**:
  - "생체 인증 설정" 버튼 추가 (지문 미활성화 시)
  - 지문 활성화 후 파이 결제 시 지문 검증
  - 상태 표시 (지문 활성화됨)

### 사용 흐름

```
1. 사용자가 테스트를 시도 → 포인트 부족
   ↓
2. "포인트가 부족합니다" 모달 표시
   ├─ 📺 광고 보기 버튼
   ├─ 👆 생체 인증 설정 버튼 (처음에만 표시)
   ├─ 💳 파이결제 버튼
   └─ X 닫기 버튼
   ↓
3a. "생체 인증 설정" 버튼 클릭
   ↓
3b. BiometricSetupModal 열림 (🔐 생체 인증 설정)
   ↓
4. "지문으로 인증" 버튼 클릭
   ↓
5. 디바이스의 지문 인증 요청
   ├─ 등록된 지문으로 인증
   ├─ 설정 성공 메시지
   └─ 모달 자동 닫힘
   ↓
6. 포인트 모달로 돌아옴
   ├─ "생체 인증 설정" 버튼 → 제거됨
   ├─ "파이결제" 버튼 → 🔐 표시 추가
   └─ 상태 변경: isBiometricEnabled = true
   ↓
7. 이후 "파이결제" 클릭 시
   ├─ 지문 검증 (WebAuthn)
   ├─ 검증 성공 → 파이 결제 진행
   └─ 검증 실패 → 에러 메시지
```

### 기술 구현

#### WebAuthn API 사용
```typescript
// 지문 인증 설정 (등록)
const credential = await navigator.credentials.create({
  publicKey: {
    challenge: new Uint8Array(32),
    rp: { name: "Test App" },
    user: {
      id: new Uint8Array(16),
      name: "user@example.com",
      displayName: "User",
    },
    pubKeyCredParams: [{ alg: -7, type: "public-key" }],
    timeout: 60000,
    attestation: "direct",
  },
});

// 지문 인증 검증 (인증)
const assertion = await navigator.credentials.get({
  publicKey: {
    challenge: new Uint8Array(32),
    timeout: 60000,
    userVerification: "preferred",
  },
});
```

#### 상태 관리
```typescript
const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);
const [showBiometricSetup, setShowBiometricSetup] = useState(false);
```

### 브라우저 호환성

| 브라우저 | 지원 여부 | 비고 |
|---------|----------|------|
| Chrome | ✅ | 완벽 지원 |
| Firefox | ✅ | 완벽 지원 |
| Safari | ✅ | iOS 14+ |
| Edge | ✅ | 완벽 지원 |
| 기타 모바일 | ✅ | 기기 지문 리더 필요 |

### 보안 고려사항

1. **디바이스 기반 보안**: 지문 데이터는 절대 서버에 전송되지 않음
2. **WebAuthn 표준**: FIDO2 알고리즘 사용
3. **타임아웃**: 60초 제한으로 보안 강화
4. **사용자 검증**: "preferred" 수준으로 설정

### 에러 처리

| 에러 | 원인 | 해결책 |
|------|------|--------|
| NotSupportedError | 브라우저 미지원 | 최신 브라우저 업데이트 |
| NotAllowedError | 사용자 거부 | 다시 시도 |
| InvalidStateError | 이미 등록됨 | 설정 완료 상태 |
| TimeoutError | 시간 초과 | 다시 시도 |

### 다국어 지원

11개 언어로 완벽하게 지원됩니다:
- 한국어 (ko)
- 일본어 (ja)
- 중국어 (zh)
- 스페인어 (es)
- 프랑스어 (fr)
- 독일어 (de)
- 포르투갈어 (pt)
- 힌디어 (hi)
- 베트남어 (vi)
- 태국어 (th)
- 영어 (en)

### 주요 특징

✅ **빠른 결제**: 지문 인증으로 더 빠른 결제
✅ **보안 강화**: 비밀번호 없이 생체 인증
✅ **사용자 편의**: 직관적인 UI와 명확한 상태 표시
✅ **다국어 지원**: 전 세계 사용자 지원
✅ **표준 준수**: WebAuthn/FIDO2 표준 준수

### 테스트 방법

1. 포인트 부족 상황 생성
2. "포인트 부족" 모달 표시 확인
3. "👆 생체 인증 설정" 버튼 클릭
4. BiometricSetupModal 열림 확인
5. "지문으로 인증" 버튼 클릭
6. 디바이스 지문 인증 진행
7. 성공 메시지 표시 확인
8. 모달 자동 닫힘 확인
9. 포인트 모달에서 🔐 표시 확인
10. "파이결제" 버튼 클릭 시 지문 검증 확인

### 참고사항

- 모바일 기기에서 최적화됨
- PC에서는 Windows Hello 또는 Safari의 Touch ID 지원
- 지문 데이터는 로컬 저장소에만 유지
- 각 결제마다 지문 검증 필요
