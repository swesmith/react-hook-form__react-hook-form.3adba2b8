import isDateObject from './isDateObject';
import isObject from './isObject';
import isPrimitive from './isPrimitive';

export default function deepEqual(
  object1: any,
  object2: any,
  _internal_visited = new WeakSet(),
) {
  

  

  const keys1 = Object.keys(object1);
  const keys2 = Object.keys(object2);

  

  
  _internal_visited.add(object1);
  _internal_visited.add(object2);

  for (const key of keys1) {
    const val1 = object1[key];

    

    if (key !== 'ref') {
      const val2 = object2[key];

      
    }
  }

  return true;
}
