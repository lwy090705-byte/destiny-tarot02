"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/contexts/i18n-context";
import { getTranslation } from "@/lib/translations";
import { Trash2 } from "lucide-react";

interface ProfileManagerProps {
  userName: string;
  userGender: string;
  onNameChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  selectedProfile: { name: string; date: string; time: string; gender: string; calendarType?: string } | null;
  onProfileSelect: (profile: { name: string; date: string; time: string; gender: string; calendarType?: string } | null) => void;
  savedProfiles: Array<{ name: string; date: string; time: string; gender: string; calendarType?: string }>;
  onSavedProfilesChange: (profiles: Array<{ name: string; date: string; time: string; gender: string; calendarType?: string }>) => void;
}

export function ProfileManager({
  userName,
  userGender,
  onNameChange,
  onGenderChange,
  selectedProfile,
  onProfileSelect,
  savedProfiles,
  onSavedProfilesChange,
}: ProfileManagerProps) {
  const { language } = useI18n();
  const uiText =
    language === "ja"
      ? { deleteProfile: "プロフィールを削除" }
      : language === "ko"
        ? { deleteProfile: "프로필 삭제" }
        : language === "zh"
          ? { deleteProfile: "删除个人资料" }
          : language === "es"
            ? { deleteProfile: "Eliminar perfil" }
            : language === "fr"
              ? { deleteProfile: "Supprimer le perfil" }
              : language === "de"
                ? { deleteProfile: "Profil löschen" }
                : language === "pt"
                  ? { deleteProfile: "Deletar perfil" }
                  : language === "hi"
                    ? { deleteProfile: "प्रोफ़ाइल हटाएं" }
                    : language === "vi"
                      ? { deleteProfile: "Xóa Hồ Sơ" }
                      : language === "th"
                        ? { deleteProfile: "ลบโปรไฟล์" }
                        : { deleteProfile: "Delete profile" };
  const [profileYear, setProfileYear] = useState("");
  const [profileMonth, setProfileMonth] = useState("");
  const [profileDay, setProfileDay] = useState("");
  const [profileTime, setProfileTime] = useState("");
  const [isLunar, setIsLunar] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 100 }, (_, i) => currentYear - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  // Load saved profiles from localStorage on mount and migrate old data format
  useEffect(() => {
    try {
      const stored = localStorage.getItem("profileManager_savedProfiles");
      if (stored) {
        const profiles = JSON.parse(stored) as Array<any>;
        // Migrate old format (with translated lunar labels) to new format (with calendarType key)
        const migratedProfiles = profiles.map(profile => {
          if (!profile.calendarType) {
            // Extract calendar type from date if it has old lunar labels
            const lunarPatterns = ["(음력)", "(农历)", "(旧暦)", "(Lunar)", "(Lunaire)", "(Mondkalender)", "(चंद्र तिथि)", "(チャンタル)", "(Lunar)"];
            const hasLunar = lunarPatterns.some(pattern => profile.date.includes(pattern));
            
            return {
              ...profile,
              date: profile.date.replace(/\s*\([^)]*\)/g, ""), // Remove all lunar labels from date
              calendarType: hasLunar ? "lunar" : "solar",
            };
          }
          return profile;
        });
        onSavedProfilesChange(migratedProfiles);
        // Save migrated data back
        localStorage.setItem("profileManager_savedProfiles", JSON.stringify(migratedProfiles));
      }
    } catch (error) {
      console.error("Failed to load saved profiles:", error);
    }
  }, [onSavedProfilesChange]);

  const handleAddProfile = () => {
    if (userName && profileYear && profileMonth && profileDay && profileTime) {
      if (savedProfiles.length < 10) {
        const newProfile = {
          name: userName,
          date: `${profileYear}-${profileMonth}-${profileDay}`,
          time: profileTime,
          gender: userGender,
          calendarType: isLunar ? "lunar" : "solar",
        };
        const updatedProfiles = [...savedProfiles, newProfile];
        onSavedProfilesChange(updatedProfiles);
        // Save to localStorage
        localStorage.setItem("profileManager_savedProfiles", JSON.stringify(updatedProfiles));
        // Reset form
        onNameChange("");
        setProfileYear("");
        setProfileMonth("");
        setProfileDay("");
        setProfileTime("");
      }
    }
  };

  const handleDeleteProfile = (idx: number) => {
    const updatedProfiles = savedProfiles.filter((_, i) => i !== idx);
    onSavedProfilesChange(updatedProfiles);
    // Save to localStorage
    localStorage.setItem("profileManager_savedProfiles", JSON.stringify(updatedProfiles));
  };

  return (
    <div className="bg-white rounded-2xl p-6 mb-8 shadow-lg border border-purple-200 transition-smooth card-hover" style={{
      borderLeft: '6px solid #7b1fa2',
      boxShadow: '0 6px 15px rgba(123,31,162,0.3)'
    }}>
      <h2 className="text-lg font-bold text-purple-900 mb-6 truncate">
        {getTranslation(language, "profile.title")}
      </h2>

      <div className="space-y-6">
        {/* Name Input + Add Button (Same Row) */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="font-semibold text-purple-800 block truncate mb-1" style={{ fontSize: '15px' }}>
              {getTranslation(language, "profile.nameLabel")}
            </label>
            <Input
              type="text"
              placeholder={getTranslation(language, "profile.namePlaceholder")}
              value={userName}
              onChange={(e) => onNameChange(e.target.value)}
              className="rounded-xl border-purple-200 bg-white text-sm h-9 transition-smooth focus-visible:ring-2"
            />
          </div>
          <div className="flex items-end">
            <Button
              onClick={handleAddProfile}
              className="bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-lg transition-smooth active:scale-97 h-9 px-3 font-medium text-xs"
            >
              {getTranslation(language, "profile.add")}
            </Button>
          </div>
        </div>

        {/* Gender Selection */}
        <div>
          <label className="font-semibold text-purple-800 block truncate mb-2" style={{ fontSize: '15px' }}>
            {getTranslation(language, "profile.genderLabel")}
          </label>
          <div className="flex gap-2">
            <Button
              variant={userGender === "male" ? "default" : "outline"}
              size="sm"
              onClick={() => onGenderChange("male")}
              className={`flex-1 rounded-lg text-xs h-9 px-3 truncate transition-smooth active:scale-97 font-medium ${
                userGender === "male"
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                  : "bg-white/70 hover:bg-white hover:shadow-sm hover:border-purple-300"
              }`}
            >
              {getTranslation(language, "profile.genderMale")}
            </Button>
            <Button
              variant={userGender === "female" ? "default" : "outline"}
              size="sm"
              onClick={() => onGenderChange("female")}
              className={`flex-1 rounded-lg text-xs h-9 px-3 truncate transition-smooth active:scale-97 font-medium ${
                userGender === "female"
                  ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md"
                  : "bg-white/70 hover:bg-white hover:shadow-sm hover:border-purple-300"
              }`}
            >
              {getTranslation(language, "profile.genderFemale")}
            </Button>
          </div>
        </div>

        {/* Calendar Selection */}
        <div className="flex gap-2">
          <Button
            variant={!isLunar ? "default" : "outline"}
            size="sm"
            onClick={() => setIsLunar(false)}
            className={`flex-1 rounded-lg text-xs h-9 px-3 truncate transition-smooth active:scale-97 font-medium ${
              !isLunar
                ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                : "bg-white/70 hover:bg-white"
            }`}
          >
            {getTranslation(language, "profile.solar")}
          </Button>
          <Button
            variant={isLunar ? "default" : "outline"}
            size="sm"
            onClick={() => setIsLunar(true)}
            className={`flex-1 rounded-lg text-xs h-9 px-3 truncate transition-smooth active:scale-97 font-medium ${
              isLunar
                ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white"
                : "bg-white/70 hover:bg-white"
            }`}
          >
            {getTranslation(language, "profile.lunar")}
          </Button>
        </div>

        {/* Date Selection */}
        <div>
          <label className="font-semibold text-purple-800 block mb-2" style={{ fontSize: '15px' }}>
            {getTranslation(language, "myungli.birthDate")}
          </label>
          <div className="grid grid-cols-3 gap-2">
            <Select value={profileYear} onValueChange={setProfileYear}>
              <SelectTrigger className="text-xs h-8">
                <SelectValue placeholder={getTranslation(language, "myungli.yearLabel")} />
              </SelectTrigger>
              <SelectContent>
                {years.map((y) => (
                  <SelectItem key={y} value={String(y)}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={profileMonth} onValueChange={setProfileMonth}>
              <SelectTrigger className="text-xs h-8">
                <SelectValue placeholder={getTranslation(language, "myungli.monthLabel")} />
              </SelectTrigger>
              <SelectContent>
                {months.map((m) => (
                  <SelectItem key={m} value={String(m).padStart(2, "0")}>
                    {String(m).padStart(2, "0")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={profileDay} onValueChange={setProfileDay}>
              <SelectTrigger className="text-xs h-8">
                <SelectValue placeholder={getTranslation(language, "myungli.dayLabel")} />
              </SelectTrigger>
              <SelectContent>
                {days.map((d) => (
                  <SelectItem key={d} value={String(d).padStart(2, "0")}>
                    {String(d).padStart(2, "0")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Birth Time Selection */}
        <div>
          <label className="font-semibold text-purple-800 block mb-2" style={{ fontSize: '15px' }}>
            {getTranslation(language, "myungli.birthTime")}
          </label>
          <Select value={profileTime} onValueChange={setProfileTime}>
            <SelectTrigger className="text-xs h-8">
              <SelectValue placeholder={getTranslation(language, "myungli.birthTime")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unknown">{getTranslation(language, "myungli.birthTimeUnknown")}</SelectItem>
              {Object.entries(getTranslation(language, "myungli.hours") as Record<string, string>).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Saved Profiles List */}
        {savedProfiles.length > 0 && (
          <div>
            <label className="font-semibold text-purple-800 block mb-2" style={{ fontSize: '15px' }}>
              {getTranslation(language, "profile.savedProfiles")}
            </label>
            <div className="space-y-2 bg-white/50 rounded-lg p-3">
              {savedProfiles.map((profile, idx) => {
                const isSelected = selectedProfile && 
                  selectedProfile.name === profile.name && 
                  selectedProfile.date === profile.date && 
                  selectedProfile.time === profile.time;
                
                // Get calendar type label based on current language
                const getCalendarLabel = (calendarType?: string) => {
                  const type = calendarType || (profile.date.includes("(음력)") || profile.date.includes("(") ? "lunar" : "solar");
                  return type === "lunar" ? getTranslation(language, "profile.lunar") : getTranslation(language, "profile.solar");
                };

                // Get gender label based on current language
                const getGenderLabel = (gender: string) => {
                  return gender === "male" ? getTranslation(language, "profile.genderMale") : getTranslation(language, "profile.genderFemale");
                };
                
                return (
                  <div 
                    key={idx} 
                    className="text-xs p-3 rounded flex items-center justify-between gap-2 cursor-pointer transition-all duration-200"
                    style={{
                      backgroundColor: isSelected ? "#e9ddff" : "#f5f5f5",
                      border: isSelected ? "2px solid #7b5cff" : "1px solid #e5e5e5",
                      color: isSelected ? "#5a3df0" : "#333",
                      fontWeight: isSelected ? "bold" : "normal",
                    }}
                    onClick={() => onProfileSelect(isSelected ? null : profile)}
                  >
                    <span><span className="font-medium">{profile.name}</span> • {profile.date} ({getCalendarLabel(profile.calendarType)}) • {profile.time} • {getGenderLabel(profile.gender)}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteProfile(idx);
                      }}
                      className="flex-shrink-0 p-1 hover:bg-red-100 rounded transition-colors"
                      title={uiText.deleteProfile}
                    >
                      <Trash2 size={14} className="text-red-500" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
