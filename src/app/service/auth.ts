import { Injectable,inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, updateProfile, UserProfile, UserCredential } from '@angular/fire/auth';
import { doc, Firestore, setDoc } from '@angular/fire/firestore';
import { VendorProfile } from '../model/user.model';
import {HttpClient} from '@angular/common/http';
import {from, map, Observable, switchMap} from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  auth = inject(Auth);
  fireStore = inject(Firestore);
  http = inject(HttpClient)

   registerVendor(email: string, password: string, data: Partial<VendorProfile>): Observable<VendorProfile> {
  // 1. Create the Auth User
  return from(createUserWithEmailAndPassword(this.auth, email, password)).pipe(
    switchMap((userCredential: UserCredential) => {
      const uid = userCredential.user.uid;
      const userDocRef = doc(this.fireStore, `vendors/${uid}`);

      // Create the full profile object to save
      const vendorProfile: VendorProfile = {
        uid: uid,
        email: email,
        storeName: data.storeName || '',
        storeAddress: data.storeAddress || '',
        phoneNumber: data.phoneNumber || '',
        nin: data.nin || '',
        role: 'vendor',
        isVerified: false,
        createdAt: new Date().toISOString()
      };

      // 2. Save to Firestore and then return the profile object
      return from(setDoc(userDocRef, vendorProfile)).pipe(
        map(() => vendorProfile)
      );
    })
  );
}
   registerUser(email:string,confirmPassword:string ,data:Partial<UserProfile>):Observable<UserProfile>{
    return from(createUserWithEmailAndPassword(this.auth, email,confirmPassword)).pipe(
      switchMap((userCredential: UserCredential) => {
        const uid = userCredential.user.uid;
        const userDocRef = doc(this.fireStore, `users/${uid}`);
        const users :UserProfile ={
          uid: uid,
          email: email!,
          role: 'user',
          isVerified: false,
          createdAt: new Date().toISOString()
        }
      return  from( setDoc(userDocRef,users)).pipe(
      map(()=> users)
    )

  }))
}
    // await updateProfile(userCredential.user, { displayName: email });
    // return userCredential.user;


}
