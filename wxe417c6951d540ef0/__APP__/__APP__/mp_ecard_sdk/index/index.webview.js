$gwx_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_13 || [];
function gz$gwx_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAuth']])
Z([3,'auth'])
Z([3,'auth-logo'])
Z([3,'../img/logo.png'])
Z([3,'title'])
Z([3,' 您正在授权 '])
Z([3,'merchant-name'])
Z([a,[[2,'+'],[1,' '],[[7],[3,'appName']]]])
Z([3,'sub-title'])
Z([3,'通过腾讯云E证通核验并获取您的身份信息'])
Z([3,'agreement'])
Z([3,'changeAgree'])
Z([[7],[3,'isAgree']])
Z(z[10])
Z(z[11])
Z([3,'display:inline'])
Z([3,'已阅读并同意'])
Z([3,'/mp_ecard_sdk/protocol/service/index'])
Z([3,'《腾讯云E证通服务使用协议》'])
Z([3,'和 '])
Z([3,'/mp_ecard_sdk/protocol/eid/index'])
Z([3,'《eID数字身份小程序服务协议》'])
Z([3,'button-area'])
Z([3,'navigateToEid'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isAgree']]],[[7],[3,'isNavigating']]])
Z([3,' 确认授权 '])
Z([[7],[3,'showWebView']])
Z([3,'handleWebViewError'])
Z([3,'handleWebViewLoad'])
Z([[7],[3,'redirectUri']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_13=true;
var x=['./mp_ecard_sdk/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_13_1()
var bCM=_v()
_(r,bCM)
if(_oz(z,0,e,s,gg)){bCM.wxVkey=1
var xEM=_n('view')
_rz(z,xEM,'class',1,e,s,gg)
var oFM=_n('view')
_rz(z,oFM,'class',2,e,s,gg)
var fGM=_n('image')
_rz(z,fGM,'src',3,e,s,gg)
_(oFM,fGM)
_(xEM,oFM)
var cHM=_n('view')
_rz(z,cHM,'class',4,e,s,gg)
var hIM=_oz(z,5,e,s,gg)
_(cHM,hIM)
var oJM=_n('view')
_rz(z,oJM,'class',6,e,s,gg)
var cKM=_oz(z,7,e,s,gg)
_(oJM,cKM)
_(cHM,oJM)
_(xEM,cHM)
var oLM=_n('view')
_rz(z,oLM,'class',8,e,s,gg)
var lMM=_oz(z,9,e,s,gg)
_(oLM,lMM)
_(xEM,oLM)
var aNM=_n('view')
_rz(z,aNM,'class',10,e,s,gg)
var tOM=_n('checkbox-group')
_rz(z,tOM,'bindchange',11,e,s,gg)
var ePM=_mz(z,'checkbox',['checked',12,'value',1],[],e,s,gg)
_(tOM,ePM)
_(aNM,tOM)
var bQM=_n('view')
var oRM=_n('view')
var xSM=_mz(z,'view',['bindtap',14,'style',1],[],e,s,gg)
var oTM=_oz(z,16,e,s,gg)
_(xSM,oTM)
_(oRM,xSM)
var fUM=_n('navigator')
_rz(z,fUM,'url',17,e,s,gg)
var cVM=_oz(z,18,e,s,gg)
_(fUM,cVM)
_(oRM,fUM)
var hWM=_oz(z,19,e,s,gg)
_(oRM,hWM)
_(bQM,oRM)
var oXM=_n('view')
var cYM=_n('navigator')
_rz(z,cYM,'url',20,e,s,gg)
var oZM=_oz(z,21,e,s,gg)
_(cYM,oZM)
_(oXM,cYM)
_(bQM,oXM)
_(aNM,bQM)
_(xEM,aNM)
var l1M=_n('view')
_rz(z,l1M,'class',22,e,s,gg)
var a2M=_mz(z,'button',['bindtap',23,'disabled',1],[],e,s,gg)
var t3M=_oz(z,25,e,s,gg)
_(a2M,t3M)
_(l1M,a2M)
_(xEM,l1M)
_(bCM,xEM)
}
var oDM=_v()
_(r,oDM)
if(_oz(z,26,e,s,gg)){oDM.wxVkey=1
var e4M=_n('view')
var b5M=_mz(z,'web-view',['binderror',27,'bindload',1,'src',2],[],e,s,gg)
_(e4M,b5M)
_(oDM,e4M)
}
bCM.wxXCkey=1
oDM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mp_ecard_sdk/index/index.wxml'] = [$gwx_XC_13, './mp_ecard_sdk/index/index.wxml'];else __wxAppCode__['mp_ecard_sdk/index/index.wxml'] = $gwx_XC_13( './mp_ecard_sdk/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mp_ecard_sdk/index/index.wxss'] = setCssToHead([".",[1],"auth{align-items:center;display:flex;flex-direction:column;margin-top:",[0,128],"}\n.",[1],"auth-logo{height:",[0,200],";width:",[0,200],"}\n.",[1],"auth-logo wx-image{height:100%;width:100%}\n.",[1],"title{font-size:",[0,36],";line-height:",[0,56],";margin-top:",[0,20],"}\n.",[1],"merchant-name{display:inline;font-weight:700}\n.",[1],"sub-title{font-size:",[0,34],";line-height:",[0,52],";margin-top:",[0,8],"}\n.",[1],"agreement{color:#888;display:flex;font-size:",[0,28],";justify-content:center;line-height:",[0,40],";margin-top:",[0,96],"}\nwx-checkbox .",[1],"wx-checkbox-input{border-radius:50%;height:",[0,24],";width:",[0,24],"}\nwx-checkbox .",[1],"wx-checkbox-input.",[1],"wx-checkbox-input-checked{background:#006eff}\nwx-checkbox .",[1],"wx-checkbox-input.",[1],"wx-checkbox-input-checked::before{background:transparent;color:#fff;font-size:",[0,22],";height:",[0,28],";line-height:",[0,28],";text-align:center;width:",[0,28],"}\nwx-navigator{color:#006dff;display:inline}\n.",[1],"button-area{margin-top:",[0,48],"}\nwx-button{background:#fff;border:",[0,2]," solid #ddd;font-size:",[0,32],";font-weight:400!important;height:",[0,96],"!important;line-height:",[0,64],"!important;width:",[0,622],"!important}\n.",[1],"redirect{align-items:center;display:flex;flex-direction:column;margin-top:",[0,272],"}\n.",[1],"loading{height:",[0,160],";margin-bottom:",[0,32],";width:",[0,160],"}\n.",[1],"loading wx-image{height:100%;width:100%}\n.",[1],"title{font-size:",[0,34],";line-height:",[0,52],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mp_ecard_sdk/index/index.wxss:1:1126)",{path:"./mp_ecard_sdk/index/index.wxss"});
}