interface MeetingInterface {
    waktu_mulai: string;
    waktu_selesai: string;
    nama_ruangan: string;
  }
  
  interface MeetingResponseInterface {
    data: MeetingInterface[];
    loading: boolean;
    error: string | null;
  }