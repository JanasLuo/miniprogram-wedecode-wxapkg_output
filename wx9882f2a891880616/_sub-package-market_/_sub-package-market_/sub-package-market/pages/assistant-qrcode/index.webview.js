$gwx3_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_4 || [];
function gz$gwx3_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isLoading']],[[2,'!'],[[7],[3,'isError']]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'pageRetry'])
Z([3,'assistant-qrcode-page'])
Z([3,'#FFFFFF'])
Z([3,'onBack'])
Z([1,true])
Z(z[6])
Z([3,'aoi'])
Z([3,'navbar-content'])
Z([3,'闲置帮帮'])
Z([3,'container'])
Z([3,'true'])
Z([3,'bcg'])
Z([3,'widthFix'])
Z([1,'https://gw.alicdn.com/imgextra/i4/O1CN01cirFEI1RdsadsnK3U_!!6000000002135-2-tps-1125-2172.png'])
Z([3,'width: 750rpx;height: 100vh;'])
Z([[7],[3,'barrageInfos']])
Z([3,'position:absolute;top:220rpx;'])
Z([3,'qrCode-title'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[7],[3,'hasAttached']],[1,'https://gw.alicdn.com/imgextra/i3/O1CN012wQLw820MU6pQ1Xqn_!!6000000006835-2-tps-437-70.png'],[1,'https://gw.alicdn.com/imgextra/i1/O1CN014xgff11fveagure8f_!!6000000004069-2-tps-437-69.png']])
Z([3,'default-qrCode-container'])
Z([3,'longPress'])
Z([3,'qrCode'])
Z(z[6])
Z([[7],[3,'qrCodeUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_4=true;
var x=['./sub-package-market/pages/assistant-qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_4_1()
var cTH=_v()
_(r,cTH)
if(_oz(z,0,e,s,gg)){cTH.wxVkey=1
var oVH=_n('page-loading')
_(cTH,oVH)
}
var hUH=_v()
_(r,hUH)
if(_oz(z,1,e,s,gg)){hUH.wxVkey=1
var cWH=_n('page-error')
_rz(z,cWH,'bind:action',2,e,s,gg)
_(hUH,cWH)
}
var oXH=_n('view')
_rz(z,oXH,'class',3,e,s,gg)
var lYH=_mz(z,'navbar',['backgroundColor',4,'bind:onBack',1,'haveHandleBackAction',2,'showBackIcon',3,'slotName',4],[],e,s,gg)
var aZH=_n('view')
_rz(z,aZH,'class',9,e,s,gg)
var t1H=_n('text')
var e2H=_oz(z,10,e,s,gg)
_(t1H,e2H)
_(aZH,t1H)
_(lYH,aZH)
_(oXH,lYH)
var b3H=_mz(z,'scroll-view',['class',11,'scrollY',1],[],e,s,gg)
var o4H=_mz(z,'image',['class',13,'mode',1,'src',2,'style',3],[],e,s,gg)
_(b3H,o4H)
var x5H=_mz(z,'barrage',['barrageItems',17,'barrageStyle',1],[],e,s,gg)
_(b3H,x5H)
var o6H=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(b3H,o6H)
var f7H=_n('view')
_rz(z,f7H,'class',22,e,s,gg)
var c8H=_mz(z,'image',['bind:longpress',23,'class',1,'showMenuByLongpress',2,'src',3],[],e,s,gg)
_(f7H,c8H)
_(b3H,f7H)
_(oXH,b3H)
_(r,oXH)
cTH.wxXCkey=1
cTH.wxXCkey=3
hUH.wxXCkey=1
hUH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-market/pages/assistant-qrcode/index.wxml'] = [$gwx3_XC_4, './sub-package-market/pages/assistant-qrcode/index.wxml'];else __wxAppCode__['sub-package-market/pages/assistant-qrcode/index.wxml'] = $gwx3_XC_4( './sub-package-market/pages/assistant-qrcode/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-package-market/pages/assistant-qrcode/index.wxss'] = setCssToHead([".",[1],"assistant-qrcode-page{background-color:#fff;display:flex;flex-direction:column;height:100vh;overflow-y:scroll;position:relative;width:",[0,750],"}\n.",[1],"assistant-qrcode-page .",[1],"navbar-content{align-items:center;display:flex;justify-content:center;width:",[0,750],"}\n.",[1],"assistant-qrcode-page .",[1],"container{display:flex;flex:1;flex-direction:column;font-size:0;overflow:auto;overflow-y:scroll;position:relative;width:",[0,750],"}\n.",[1],"assistant-qrcode-page .",[1],"container .",[1],"qrCode-title{height:",[0,70],";left:50%;position:absolute;top:",[0,724],";transform:translate(-50%);width:",[0,296],"}\n.",[1],"assistant-qrcode-page .",[1],"container .",[1],"default-qrCode-container{align-items:center;background-color:#fff5b7;border-radius:",[0,8],";display:flex;flex-direction:row;height:",[0,368],";justify-content:center;left:50%;position:absolute;top:",[0,816],";transform:translate(-50%);width:",[0,368],"}\n.",[1],"assistant-qrcode-page .",[1],"container .",[1],"default-qrCode-container .",[1],"qrCode{height:",[0,316],";width:",[0,316],"}\n",],undefined,{path:"./sub-package-market/pages/assistant-qrcode/index.wxss"});
}