import { GenericBadgeModel } from './badge';

export interface PredefinedBadgeModel extends Pick<
GenericBadgeModel,
  'label' | 'variant' | 'icon' | 'size' | 'dismissible'
> {}