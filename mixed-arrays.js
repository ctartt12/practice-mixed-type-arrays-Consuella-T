//Task 1: Create Profile
let profile = [
`Sway`,
29,
 true,
`United States`,
[`coding`, `eating` ]]

//Task 2: Access and log Profile Details
console.log('User name:', profile[0])
console.log('Second hobby:', profile[4][1])

// Task 3: Modify the Profile
profile[1] = 30 // Update age
profile[4].push('traveling') // Add a new hobby

// Task 4: Display the Updated Profile
console.log('Updated profile:', profile)