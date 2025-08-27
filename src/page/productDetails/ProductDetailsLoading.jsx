
import { OrbitProgress } from 'react-loading-indicators'

function ProductDetailsLoading() {
    return (
        <div className='h-lvh flex justify-center items-center'>
            <OrbitProgress size='large' color="#0090f0" variant="track-disc" speedPlus="0" easing="linear" />
        </div>
    )
}

export default ProductDetailsLoading