interface DropDownPreviewPeops {
    label: string;
}

const DropDownSelectorPreview = ({label}: DropDownPreviewPeops) => {
   return (
    <p className="text-sm px-4">{label}</p>
   )
}

export default DropDownSelectorPreview;