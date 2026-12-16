import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Checklist } from './Checklist.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ChecklistItem {
  export type PropertyKeys =
    | 'checkedAt'
    | 'checklistId'
    | 'createdAt'
    | 'isChecked'
    | 'itemId'
    | 'parentItemId'
    | 'position'
    | 'text'
    | 'updatedAt';

  export interface Links {
    readonly checklist: $SingleLinkAccessor<Checklist>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChecklistId'
     */
    readonly checklistId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsChecked'
     */
    readonly isChecked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemId'
     */
    readonly itemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ParentItemId'
     */
    readonly parentItemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Position'
     */
    readonly position: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Text'
     */
    readonly text: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ChecklistItem, ChecklistItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChecklistItem.Props = keyof ChecklistItem.Props,
  > = $Osdk.Instance<ChecklistItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChecklistItem.Props = keyof ChecklistItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChecklistItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChecklistItem';
  primaryKeyApiName: 'itemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChecklistItem.ObjectSet;
    props: ChecklistItem.Props;
    linksType: ChecklistItem.Links;
    strictProps: ChecklistItem.StrictProps;
    requiredProps: 'itemId';
    apiName: 'ChecklistItem';
    description: 'One line of a checklist; can be indented one level under another item.';
    displayName: 'Checklist Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      checklist: $ObjectMetadata.Link<Checklist, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'itemId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChecklistId'
       */
      checklistId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsChecked'
       */
      isChecked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemId'
       */
      itemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentItemId'
       */
      parentItemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Position'
       */
      position: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Text'
       */
      text: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.ChecklistItem';
    status: 'ACTIVE';
    titleProperty: 'text';
    type: 'object';
    visibility: undefined;
  };
}

export const ChecklistItem = {
  type: 'object',
  apiName: 'ChecklistItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'itemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChecklistItem',
  },
} satisfies ChecklistItem & { internalDoNotUseMetadata: { rid: string } } as ChecklistItem;
