$gwx58_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_83 || [];
function gz$gwx58_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWxButton']])
Z([3,'handleAgreePrivacyAuth'])
Z([3,'handleGetMobile'])
Z([3,'handleClick'])
Z([[7],[3,'btnId']])
Z([3,'account-wx-button btn-class'])
Z([[7],[3,'openType']])
Z([[7],[3,'mobileQuotaToast']])
Z([[7],[3,'customStyle']])
Z([1,true])
Z([3,'handleShowLogin'])
Z(z[5])
Z(z[8])
Z([3,'handlePopupClose'])
Z([3,'handleLoginYzFail'])
Z([3,'handleLoginYzSuccess'])
Z([[7],[3,'isFromAuthComponent']])
Z([[2,'||'],[[7],[3,'showYzLogin']],[[7],[3,'autoShowYzLogin']]])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_83=true;
var x=['./packages/async-main/components/account/wx-login-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_83_1()
var eF4=_v()
_(r,eF4)
if(_oz(z,0,e,s,gg)){eF4.wxVkey=1
var bG4=_mz(z,'button',['bindagreeprivacyauthorization',1,'bindgetphonenumber',1,'bindtap',2,'buttonId',3,'class',4,'openType',5,'phoneNumberNoQuotaToast',6,'style',7],[],e,s,gg)
var oH4=_n('slot')
_(bG4,oH4)
_(eF4,bG4)
}
else{eF4.wxVkey=2
var xI4=_mz(z,'button',['bind:tap',10,'class',1,'style',2],[],e,s,gg)
var oJ4=_n('slot')
_(xI4,oJ4)
_(eF4,xI4)
var fK4=_mz(z,'a',['bind:closeAccountLogin',13,'bind:loginFail',1,'bind:loginSuccess',2,'isFromAuthComponent',3,'show',4],[],e,s,gg)
_(eF4,fK4)
}
var cL4=_n('b')
_rz(z,cL4,'id',18,e,s,gg)
_(r,cL4)
eF4.wxXCkey=1
eF4.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_83";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/wx-login-button/index.wxml'] = [$gwx58_XC_83, './packages/async-main/components/account/wx-login-button/index.wxml'];else __wxAppCode__['packages/async-main/components/account/wx-login-button/index.wxml'] = $gwx58_XC_83( './packages/async-main/components/account/wx-login-button/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-main/components/account/wx-login-button/index.wxss'] = setCssToHead([".",[1],"account-wx-button{padding:0;border-radius:0;background-color:initial;font-size:inherit;color:inherit;line-height:inherit}\n.",[1],"account-wx-button:after{border:none}\n",],undefined,{path:"./packages/async-main/components/account/wx-login-button/index.wxss"});
}