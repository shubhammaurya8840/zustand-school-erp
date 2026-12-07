'use client';

import React from 'react';
import { LibraryWorkspace } from '@/components/library/LibraryWorkspace';

export default function AdminLibraryPage() {
  return <LibraryWorkspace currentRole="admin" />;
}
