import {
  User,
  WorkerProfile,
  ClientProfile,
  Job,
  Application,
  Chat,
  Payment,
  Analytics,
  Message,
  Notification,
  Agreement,
  MovementRecord,
  Complaint,
} from '@/types';

// In-memory data store
class DataStore {
  users: User[] = [];
  workerProfiles: WorkerProfile[] = [];
  clientProfiles: ClientProfile[] = [];
  jobs: Job[] = [];
  applications: Application[] = [];
  chats: Chat[] = [];
  payments: Payment[] = [];
  notifications: Notification[] = [];
  agreements: Agreement[] = [];
  movementRecords: MovementRecord[] = [];
  complaints: Complaint[] = [];

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed workers
    this.workerProfiles = [
      {
        id: 'w1',
        userId: 'u1',
        name: 'Priya Sharma',
        photo: '',
        skills: ['Maid', 'Cook'],
        experience: '2-5',
        preferredLocation: 'South Delhi',
        workType: 'both',
        hourlyRate: 800,
        availability: 'available',
        kycStatus: 'verified',
        policeVerification: 'verified',
        trustScore: 4.5,
        bio: 'Experienced domestic help with 4 years of experience. Good at cooking North Indian food.',
        aadhaarNumber: 'XXXX-XXXX-1234',
        address: 'Village Sundari, Ranchi, Jharkhand',
      },
      {
        id: 'w2',
        userId: 'u2',
        name: 'Laxmi Devi',
        photo: '',
        skills: ['Babysitter', 'Elderly Care'],
        experience: '5+',
        preferredLocation: 'East Delhi',
        workType: 'live-out',
        hourlyRate: 1000,
        availability: 'available',
        kycStatus: 'verified',
        policeVerification: 'pending',
        trustScore: 4.8,
        bio: 'Specialized in childcare and elderly care. 8 years of experience with infants and seniors.',
      },
      {
        id: 'w3',
        userId: 'u3',
        name: 'Kamala Singh',
        photo: '',
        skills: ['Cleaner', 'Maid'],
        experience: '0-2',
        preferredLocation: 'West Delhi',
        workType: 'both',
        hourlyRate: 500,
        availability: 'available',
        kycStatus: 'pending',
        policeVerification: 'pending',
        trustScore: 3.0,
        bio: 'New to the field but eager to learn. Fast learner and hard working.',
      },
      {
        id: 'w4',
        userId: 'u4',
        name: 'Ramesh Kumar',
        photo: '',
        skills: ['Driver'],
        experience: '5+',
        preferredLocation: 'Central Delhi',
        workType: 'live-in',
        hourlyRate: 1500,
        availability: 'busy',
        kycStatus: 'verified',
        policeVerification: 'verified',
        trustScore: 4.2,
        bio: 'Professional driver with 10 years of experience. Familiar with Delhi NCR routes.',
      },
      {
        id: 'w5',
        userId: 'u5',
        name: 'Sunita Verma',
        photo: '',
        skills: ['Cook', 'Maid'],
        experience: '2-5',
        preferredLocation: 'Gurgaon',
        workType: 'both',
        hourlyRate: 900,
        availability: 'available',
        kycStatus: 'verified',
        policeVerification: 'verified',
        trustScore: 4.6,
        bio: 'Expert in multi-cuisine cooking. Specializes in Bihari and North Indian dishes.',
      },
    ];

    // Seed clients
    this.clientProfiles = [
      {
        id: 'c1',
        userId: 'u6',
        name: 'Amit Agarwal',
        address: '123, Green Park Extension',
        preferredArea: 'South Delhi',
      },
      {
        id: 'c2',
        userId: 'u7',
        name: 'Neha Patel',
        address: '456, Sector 56, Gurgaon',
        preferredArea: 'Gurgaon',
      },
    ];

    // Seed users
    this.users = [
      {
        id: 'u1',
        email: 'priya@worker.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543210',
        createdAt: '2024-01-15T10:00:00Z',
      },
      {
        id: 'u2',
        email: 'laxmi@worker.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543211',
        createdAt: '2024-02-20T10:00:00Z',
      },
      {
        id: 'u3',
        email: 'kamala@worker.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543212',
        createdAt: '2024-03-10T10:00:00Z',
      },
      {
        id: 'u4',
        email: 'ramesh@worker.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543213',
        createdAt: '2024-01-05T10:00:00Z',
      },
      {
        id: 'u5',
        email: 'sunita@worker.com',
        password: 'worker123',
        role: 'worker',
        phone: '9876543214',
        createdAt: '2024-02-28T10:00:00Z',
      },
      {
        id: 'u6',
        email: 'amit@client.com',
        password: 'client123',
        role: 'client',
        phone: '9876543215',
        createdAt: '2024-01-10T10:00:00Z',
      },
      {
        id: 'u7',
        email: 'neha@client.com',
        password: 'client123',
        role: 'client',
        phone: '9876543216',
        createdAt: '2024-02-15T10:00:00Z',
      },
      {
        id: 'u8',
        email: 'admin@agency.com',
        password: 'admin123',
        role: 'admin',
        phone: '9876543217',
        createdAt: '2024-01-01T10:00:00Z',
      },
    ];

    // Seed jobs
    this.jobs = [
      {
        id: 'j1',
        clientId: 'c1',
        clientName: 'Amit Agarwal',
        workType: 'Cook',
        salaryMin: 800,
        salaryMax: 1200,
        location: 'South Delhi',
        householdSize: '3 BHK',
        workTiming: 'Full Time (Morning)',
        urgency: 'normal',
        specialRequirements: 'Must know multi-cuisine cooking',
        status: 'open',
        createdAt: '2024-03-20T10:00:00Z',
      },
      {
        id: 'j2',
        clientId: 'c2',
        clientName: 'Neha Patel',
        workType: 'Babysitter',
        salaryMin: 1000,
        salaryMax: 1500,
        location: 'Gurgaon',
        householdSize: '2 BHK',
        workTiming: 'Part Time (Evening)',
        urgency: 'urgent',
        specialRequirements: 'Experience with infants preferred',
        status: 'open',
        createdAt: '2024-03-22T10:00:00Z',
      },
    ];

    // Seed applications
    this.applications = [
      {
        id: 'a1',
        jobId: 'j1',
        workerId: 'w1',
        workerName: 'Priya Sharma',
        clientId: 'c1',
        status: 'applied',
        message: 'I have 4 years of cooking experience and can prepare various cuisines.',
        createdAt: '2024-03-21T10:00:00Z',
      },
      {
        id: 'a2',
        jobId: 'j1',
        workerId: 'w5',
        workerName: 'Sunita Verma',
        clientId: 'c1',
        status: 'reviewed',
        message: 'I specialize in North Indian and Bihari dishes. Happy to join immediately.',
        createdAt: '2024-03-21T14:00:00Z',
      },
    ];

    // Seed chats
    this.chats = [
      {
        id: 'chat1',
        participants: ['u6', 'u1'],
        participantNames: {
          u6: 'Amit Agarwal',
          u1: 'Priya Sharma',
        },
        messages: [
          {
            id: 'm1',
            senderId: 'u6',
            senderName: 'Amit Agarwal',
            content: 'Hello Priya, I saw your profile. Are you available for cooking job?',
            createdAt: '2024-03-21T09:00:00Z',
          },
          {
            id: 'm2',
            senderId: 'u1',
            senderName: 'Priya Sharma',
            content: 'Hello sir, yes I am available. I have experience in cooking North Indian food.',
            createdAt: '2024-03-21T09:30:00Z',
          },
        ],
        createdAt: '2024-03-21T09:00:00Z',
      },
    ];

    // Seed payments
    this.payments = [
      {
        id: 'p1',
        clientId: 'c1',
        clientName: 'Amit Agarwal',
        workerId: 'w1',
        workerName: 'Priya Sharma',
        jobId: 'j1',
        amount: 5000,
        status: 'paid',
        createdAt: '2024-03-15T10:00:00Z',
      },
    ];

    // Seed notifications
    this.notifications = [
      {
        id: 'n1',
        userId: 'u1',
        type: 'job_match',
        title: 'New Job Match!',
        message: 'A new cooking job in South Delhi matches your profile.',
        link: '/dashboard/jobs',
        status: 'unread',
        createdAt: '2024-03-22T10:00:00Z',
      },
      {
        id: 'n2',
        userId: 'u6',
        type: 'application',
        title: 'New Application',
        message: 'Priya Sharma has applied to your Cook job.',
        link: '/dashboard/my-jobs',
        status: 'unread',
        createdAt: '2024-03-21T10:00:00Z',
      },
    ];

    // Seed agreements
    this.agreements = [
      {
        id: 'ag1',
        jobId: 'j1',
        workerId: 'w1',
        workerName: 'Priya Sharma',
        clientId: 'c1',
        clientName: 'Amit Agarwal',
        workType: 'Cook',
        salary: 1000,
        workTiming: 'Full Time (Morning)',
        startDate: '2024-04-01',
        endDate: '2024-09-30',
        terms: 'Standard employment agreement for domestic cook. Working hours: 8 AM to 5 PM, Monday to Saturday.',
        workerSigned: true,
        workerSignedAt: '2024-03-20T14:00:00Z',
        clientSigned: true,
        clientSignedAt: '2024-03-20T16:00:00Z',
        status: 'signed',
        createdAt: '2024-03-20T10:00:00Z',
      },
    ];

    // Seed movement records
    this.movementRecords = [
      {
        id: 'mv1',
        workerId: 'w1',
        workerName: 'Priya Sharma',
        origin: 'Ranchi, Jharkhand',
        destination: 'Delhi',
        departureDate: '2024-03-25',
        arrivalDate: '2024-03-26',
        status: 'arrived',
        notes: 'Arrived safely at placement location.',
        createdAt: '2024-03-25T08:00:00Z',
      },
    ];

    // Seed complaints
    this.complaints = [
      {
        id: 'comp1',
        complainantId: 'u6',
        complainantName: 'Amit Agarwal',
        respondentId: 'w1',
        respondentName: 'Priya Sharma',
        type: 'client_complaint',
        description: 'Worker arrived late on two occasions.',
        status: 'pending',
        createdAt: '2024-03-20T10:00:00Z',
      },
    ];
  }

  // User methods
  getUserByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  getUserById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): User {
    const newUser: User = {
      ...user,
      id: `u${this.users.length + 1}`,
      createdAt: new Date().toISOString(),
    };
    this.users.push(newUser);
    return newUser;
  }

  // Worker methods
  getWorkerProfiles(): WorkerProfile[] {
    return this.workerProfiles;
  }

  getWorkerProfileById(id: string): WorkerProfile | undefined {
    return this.workerProfiles.find((w) => w.id === id);
  }

  getWorkerProfileByUserId(userId: string): WorkerProfile | undefined {
    return this.workerProfiles.find((w) => w.userId === userId);
  }

  createWorkerProfile(profile: Omit<WorkerProfile, 'id'>): WorkerProfile {
    const newProfile: WorkerProfile = {
      ...profile,
      id: `w${this.workerProfiles.length + 1}`,
    };
    this.workerProfiles.push(newProfile);
    return newProfile;
  }

  updateWorkerProfile(id: string, updates: Partial<WorkerProfile>): WorkerProfile | undefined {
    const index = this.workerProfiles.findIndex((w) => w.id === id);
    if (index !== -1) {
      this.workerProfiles[index] = { ...this.workerProfiles[index], ...updates };
      return this.workerProfiles[index];
    }
    return undefined;
  }

  // Client methods
  getClientProfiles(): ClientProfile[] {
    return this.clientProfiles;
  }

  getClientProfileById(id: string): ClientProfile | undefined {
    return this.clientProfiles.find((c) => c.id === id);
  }

  getClientProfileByUserId(userId: string): ClientProfile | undefined {
    return this.clientProfiles.find((c) => c.userId === userId);
  }

  createClientProfile(profile: Omit<ClientProfile, 'id'>): ClientProfile {
    const newProfile: ClientProfile = {
      ...profile,
      id: `c${this.clientProfiles.length + 1}`,
    };
    this.clientProfiles.push(newProfile);
    return newProfile;
  }

  // Job methods
  getJobs(): Job[] {
    return this.jobs.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getJobById(id: string): Job | undefined {
    return this.jobs.find((j) => j.id === id);
  }

  getJobsByClientId(clientId: string): Job[] {
    return this.jobs.filter((j) => j.clientId === clientId);
  }

  getOpenJobs(): Job[] {
    return this.jobs.filter((j) => j.status === 'open');
  }

  createJob(job: Omit<Job, 'id' | 'createdAt' | 'status'>): Job {
    const newJob: Job = {
      ...job,
      id: `j${this.jobs.length + 1}`,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    this.jobs.push(newJob);
    return newJob;
  }

  updateJob(id: string, updates: Partial<Job>): Job | undefined {
    const index = this.jobs.findIndex((j) => j.id === id);
    if (index !== -1) {
      this.jobs[index] = { ...this.jobs[index], ...updates };
      return this.jobs[index];
    }
    return undefined;
  }

  // Application methods
  getApplications(): Application[] {
    return this.applications.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getApplicationById(id: string): Application | undefined {
    return this.applications.find((a) => a.id === id);
  }

  getApplicationsByJobId(jobId: string): Application[] {
    return this.applications.filter((a) => a.jobId === jobId);
  }

  getApplicationsByWorkerId(workerId: string): Application[] {
    return this.applications.filter((a) => a.workerId === workerId);
  }

  createApplication(application: Omit<Application, 'id' | 'createdAt' | 'status'>): Application {
    const newApplication: Application = {
      ...application,
      id: `a${this.applications.length + 1}`,
      status: 'applied',
      createdAt: new Date().toISOString(),
    };
    this.applications.push(newApplication);
    return newApplication;
  }

  updateApplication(id: string, updates: Partial<Application>): Application | undefined {
    const index = this.applications.findIndex((a) => a.id === id);
    if (index !== -1) {
      this.applications[index] = { ...this.applications[index], ...updates };
      return this.applications[index];
    }
    return undefined;
  }

  // Chat methods
  getChatsByUserId(userId: string): Chat[] {
    return this.chats.filter((c) => c.participants.includes(userId));
  }

  getChatById(id: string): Chat | undefined {
    return this.chats.find((c) => c.id === id);
  }

  getChatByParticipants(userId1: string, userId2: string): Chat | undefined {
    return this.chats.find((c) => 
      c.participants.includes(userId1) && c.participants.includes(userId2)
    );
  }

  createChat(participants: string[], participantNames: Record<string, string>): Chat {
    const newChat: Chat = {
      id: `chat${this.chats.length + 1}`,
      participants,
      participantNames,
      messages: [],
      createdAt: new Date().toISOString(),
    };
    this.chats.push(newChat);
    return newChat;
  }

  addMessageToChat(chatId: string, message: Omit<Message, 'id' | 'createdAt'>): Chat | undefined {
    const index = this.chats.findIndex((c) => c.id === chatId);
    if (index !== -1) {
      const newMessage: Message = {
        ...message,
        id: `m${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      this.chats[index].messages.push(newMessage);
      return this.chats[index];
    }
    return undefined;
  }

  // Payment methods
  getPayments(): Payment[] {
    return this.payments.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getPaymentsByClientId(clientId: string): Payment[] {
    return this.payments.filter((p) => p.clientId === clientId);
  }

  getPaymentsByWorkerId(workerId: string): Payment[] {
    return this.payments.filter((p) => p.workerId === workerId);
  }

  createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'status'>): Payment {
    const newPayment: Payment = {
      ...payment,
      id: `p${this.payments.length + 1}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.payments.push(newPayment);
    return newPayment;
  }

  updatePayment(id: string, updates: Partial<Payment>): Payment | undefined {
    const index = this.payments.findIndex((p) => p.id === id);
    if (index !== -1) {
      this.payments[index] = { ...this.payments[index], ...updates };
      return this.payments[index];
    }
    return undefined;
  }

  // Notification methods
  getNotificationsByUserId(userId: string): Notification[] {
    return this.notifications
      .filter((n) => n.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getUnreadNotificationsByUserId(userId: string): Notification[] {
    return this.notifications.filter((n) => n.userId === userId && n.status === 'unread');
  }

  createNotification(notification: Omit<Notification, 'id' | 'createdAt' | 'status'>): Notification {
    const newNotification: Notification = {
      ...notification,
      id: `n${this.notifications.length + 1}`,
      status: 'unread',
      createdAt: new Date().toISOString(),
    };
    this.notifications.push(newNotification);
    return newNotification;
  }

  markNotificationAsRead(id: string): Notification | undefined {
    const index = this.notifications.findIndex((n) => n.id === id);
    if (index !== -1) {
      this.notifications[index].status = 'read';
      return this.notifications[index];
    }
    return undefined;
  }

  markAllNotificationsAsRead(userId: string): void {
    this.notifications.forEach((n) => {
      if (n.userId === userId) {
        n.status = 'read';
      }
    });
  }

  // Agreement methods
  getAgreements(): Agreement[] {
    return this.agreements.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getAgreementById(id: string): Agreement | undefined {
    return this.agreements.find((a) => a.id === id);
  }

  getAgreementsByWorkerId(workerId: string): Agreement[] {
    return this.agreements.filter((a) => a.workerId === workerId);
  }

  getAgreementsByClientId(clientId: string): Agreement[] {
    return this.agreements.filter((a) => a.clientId === clientId);
  }

  getAgreementsByJobId(jobId: string): Agreement[] {
    return this.agreements.filter((a) => a.jobId === jobId);
  }

  createAgreement(agreement: Omit<Agreement, 'id' | 'createdAt' | 'workerSigned' | 'clientSigned' | 'status'>): Agreement {
    const newAgreement: Agreement = {
      ...agreement,
      id: `ag${this.agreements.length + 1}`,
      workerSigned: false,
      clientSigned: false,
      status: 'draft',
      createdAt: new Date().toISOString(),
    };
    this.agreements.push(newAgreement);
    return newAgreement;
  }

  signAgreement(id: string, role: 'worker' | 'client'): Agreement | undefined {
    const index = this.agreements.findIndex((a) => a.id === id);
    if (index !== -1) {
      const agreement = this.agreements[index];
      if (role === 'worker') {
        agreement.workerSigned = true;
        agreement.workerSignedAt = new Date().toISOString();
      } else {
        agreement.clientSigned = true;
        agreement.clientSignedAt = new Date().toISOString();
      }
      // Update status based on signatures
      if (agreement.workerSigned && agreement.clientSigned) {
        agreement.status = 'signed';
      } else if (role === 'worker') {
        agreement.status = 'pending_client';
      } else {
        agreement.status = 'pending_worker';
      }
      return agreement;
    }
    return undefined;
  }

  cancelAgreement(id: string): Agreement | undefined {
    const index = this.agreements.findIndex((a) => a.id === id);
    if (index !== -1) {
      this.agreements[index].status = 'cancelled';
      return this.agreements[index];
    }
    return undefined;
  }

  // Movement record methods
  getMovementRecords(): MovementRecord[] {
    return this.movementRecords.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getMovementRecordsByWorkerId(workerId: string): MovementRecord[] {
    return this.movementRecords.filter((m) => m.workerId === workerId);
  }

  createMovementRecord(record: Omit<MovementRecord, 'id' | 'createdAt'>): MovementRecord {
    const newRecord: MovementRecord = {
      ...record,
      id: `mv${this.movementRecords.length + 1}`,
      createdAt: new Date().toISOString(),
    };
    this.movementRecords.push(newRecord);
    return newRecord;
  }

  updateMovementRecord(id: string, updates: Partial<MovementRecord>): MovementRecord | undefined {
    const index = this.movementRecords.findIndex((m) => m.id === id);
    if (index !== -1) {
      this.movementRecords[index] = { ...this.movementRecords[index], ...updates };
      return this.movementRecords[index];
    }
    return undefined;
  }

  // Complaint methods
  getComplaints(): Complaint[] {
    return this.complaints.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getComplaintById(id: string): Complaint | undefined {
    return this.complaints.find((c) => c.id === id);
  }

  getComplaintsByStatus(status: Complaint['status']): Complaint[] {
    return this.complaints.filter((c) => c.status === status);
  }

  createComplaint(complaint: Omit<Complaint, 'id' | 'createdAt' | 'status'>): Complaint {
    const newComplaint: Complaint = {
      ...complaint,
      id: `comp${this.complaints.length + 1}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    this.complaints.push(newComplaint);
    return newComplaint;
  }

  resolveComplaint(id: string, resolution: string): Complaint | undefined {
    const index = this.complaints.findIndex((c) => c.id === id);
    if (index !== -1) {
      this.complaints[index].status = 'resolved';
      this.complaints[index].resolution = resolution;
      this.complaints[index].resolvedAt = new Date().toISOString();
      return this.complaints[index];
    }
    return undefined;
  }

  // Analytics
  getAnalytics(): Analytics {
    const activeWorkers = this.workerProfiles.filter((w) => w.availability === 'available').length;
    const openJobs = this.jobs.filter((j) => j.status === 'open').length;
    const filledJobs = this.jobs.filter((j) => j.status === 'filled').length;
    const pendingKYC = this.workerProfiles.filter((w) => w.kycStatus === 'pending').length;
    const pendingPolice = this.workerProfiles.filter((w) => w.policeVerification === 'pending').length;
    const activeAgreements = this.agreements.filter((a) => a.status === 'signed').length;
    const totalComplaints = this.complaints.length;

    return {
      totalWorkers: this.workerProfiles.length,
      activeWorkers,
      totalClients: this.clientProfiles.length,
      activeClients: this.clientProfiles.length,
      totalJobs: this.jobs.length,
      openJobs,
      totalPlacements: filledJobs,
      monthlyRevenue: this.payments.reduce((sum, p) => sum + p.amount, 0),
      pendingVerifications: pendingKYC + pendingPolice,
      totalAgreements: this.agreements.length,
      activeAgreements,
      totalComplaints,
    };
  }

  // Matching logic
  getMatchingWorkersForJob(job: Job): WorkerProfile[] {
    return this.workerProfiles.filter((worker) => {
      if (!worker.skills.includes(job.workType)) return false;
      if (worker.availability !== 'available') return false;
      if (worker.hourlyRate > job.salaryMax || worker.hourlyRate < job.salaryMin * 0.7) return false;
      if (worker.preferredLocation !== job.location) return false;
      return true;
    });
  }

  getMatchingJobsForWorker(worker: WorkerProfile): Job[] {
    return this.jobs.filter((job) => {
      if (job.status !== 'open') return false;
      if (!worker.skills.includes(job.workType)) return false;
      if (worker.hourlyRate > job.salaryMax || worker.hourlyRate < job.salaryMin * 0.7) return false;
      if (worker.preferredLocation !== job.location) return false;
      return true;
    });
  }
}

// Export singleton instance
export const dataStore = new DataStore();