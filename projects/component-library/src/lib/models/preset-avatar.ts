import { GenericAvatarModel } from './avatar';

// Subclass for predefined/simple avatars (minimal consumer API)
export interface PredefinedAvatarModel extends Pick<
  GenericAvatarModel,
  'imageUrl' | 'initials' | 'size' | 'shape' | 'status'
> {}