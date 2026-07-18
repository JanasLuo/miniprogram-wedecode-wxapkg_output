$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'showAuth']])
Z([3,'auth-box'])
Z([3,'auth-title'])
Z([3,' 欢迎登录爱教练 '])
Z([3,'auth-summary mt'])
Z([3,' 为了正常使用小程序 '])
Z([3,'auth-summary'])
Z([3,' 请点击安全授权并允许 '])
Z([3,'auth-image'])
Z([3,''])
Z([3,'https://static.ijiaolian.com/applet/login_safe.png'])
Z([[7],[3,'checked']])
Z([3,'onGetPhoneNumber'])
Z([3,'auth-btn'])
Z([3,'getPhoneNumber'])
Z([3,' 安全授权 '])
Z([3,'showToast'])
Z(z[14])
Z([3,'安全授权'])
Z([3,'agreement-box'])
Z([3,'onChange'])
Z([3,'#FF9B26'])
Z([3,'16px'])
Z([3,'square'])
Z(z[12])
Z([3,' 我已阅读并同意 '])
Z([3,'toAgreement'])
Z([3,'agreement-title'])
Z([3,'《隐私协议》和'])
Z([3,'toUserAgreement'])
Z(z[28])
Z([3,'《用户协议》'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./components/Popup/AuthPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var hIM=_mz(z,'van-popup',['closeable',-1,'round',-1,'bind:close',0,'show',1],[],e,s,gg)
var oJM=_n('view')
_rz(z,oJM,'class',2,e,s,gg)
var oLM=_n('view')
_rz(z,oLM,'class',3,e,s,gg)
var lMM=_oz(z,4,e,s,gg)
_(oLM,lMM)
_(oJM,oLM)
var aNM=_n('view')
_rz(z,aNM,'class',5,e,s,gg)
var tOM=_oz(z,6,e,s,gg)
_(aNM,tOM)
_(oJM,aNM)
var ePM=_n('view')
_rz(z,ePM,'class',7,e,s,gg)
var bQM=_oz(z,8,e,s,gg)
_(ePM,bQM)
_(oJM,ePM)
var oRM=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(oJM,oRM)
var cKM=_v()
_(oJM,cKM)
if(_oz(z,12,e,s,gg)){cKM.wxVkey=1
var xSM=_mz(z,'button',['bindgetphonenumber',13,'class',1,'openType',2],[],e,s,gg)
var oTM=_oz(z,16,e,s,gg)
_(xSM,oTM)
_(cKM,xSM)
}
else{cKM.wxVkey=2
var fUM=_mz(z,'button',['bindtap',17,'class',1],[],e,s,gg)
var cVM=_oz(z,19,e,s,gg)
_(fUM,cVM)
_(cKM,fUM)
}
var hWM=_n('view')
_rz(z,hWM,'class',20,e,s,gg)
var oXM=_mz(z,'van-checkbox',['bind:change',21,'checkedColor',1,'iconSize',2,'shape',3,'value',4],[],e,s,gg)
var cYM=_oz(z,26,e,s,gg)
_(oXM,cYM)
var oZM=_mz(z,'text',['catchtap',27,'class',1],[],e,s,gg)
var l1M=_oz(z,29,e,s,gg)
_(oZM,l1M)
_(oXM,oZM)
var a2M=_mz(z,'text',['catchtap',30,'class',1],[],e,s,gg)
var t3M=_oz(z,32,e,s,gg)
_(a2M,t3M)
_(oXM,a2M)
_(hWM,oXM)
_(oJM,hWM)
cKM.wxXCkey=1
_(hIM,oJM)
_(r,hIM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Popup/AuthPopup/index.wxml'] = [$gwx_XC_20, './components/Popup/AuthPopup/index.wxml'];else __wxAppCode__['components/Popup/AuthPopup/index.wxml'] = $gwx_XC_20( './components/Popup/AuthPopup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/Popup/AuthPopup/index.wxss'] = setCssToHead([".",[1],"auth-box{background:#fff;border-radius:",[0,5],";height:",[0,610],";text-align:center;width:",[0,630],"}\n.",[1],"auth-box .",[1],"auth-image{height:",[0,138],";margin-top:",[0,40],";width:",[0,138],"}\n.",[1],"auth-box .",[1],"auth-title{color:#1f1f1f;font-size:",[0,32],";font-weight:600;margin-top:",[0,60],"}\n.",[1],"auth-box .",[1],"auth-summary{color:#616568;font-size:",[0,28],";margin:0 auto;width:",[0,396],"}\n.",[1],"auth-box .",[1],"mt{margin-top:",[0,16],"}\n.",[1],"auth-box .",[1],"auth-btn{background:#ff9b26;border-radius:",[0,40],";box-shadow:0 ",[0,4]," ",[0,8]," ",[0,2]," rgba(245,176,76,.1);color:#fff;height:",[0,76],";line-height:",[0,76],";margin-top:",[0,40],";width:",[0,526],"}\n.",[1],"auth-box .",[1],"auth-btn::after,.",[1],"auth-box .",[1],"auth-btn::before{border:none}\n.",[1],"auth-box wx-button[class\x3d\x22auth-btn\x22]::after{border:0}\n.",[1],"auth-box .",[1],"agreement-box{font-size:",[0,22],";margin:",[0,60]," auto 0;width:",[0,526],"}\n.",[1],"auth-box .",[1],"agreement-box .",[1],"agreement-title{color:#41c1f4;font-size:",[0,22],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/Popup/AuthPopup/index.wxss:1:610)",{path:"./components/Popup/AuthPopup/index.wxss"});
}