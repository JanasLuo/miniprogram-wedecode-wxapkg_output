$gwx59_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_2 || [];
function gz$gwx59_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAuth']])
Z([3,'auth'])
Z([3,'auth-logo'])
Z([3,'../img/logo.png'])
Z([3,'title'])
Z([3,'\n    您正在授权\n    '])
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
Z([3,'/uap/mp_ecard_sdk/protocol/service/index'])
Z([3,'《腾讯云E证通服务使用协议》'])
Z([3,'和\n      '])
Z([3,'/uap/mp_ecard_sdk/protocol/eid/index'])
Z([3,'《eID数字身份小程序服务协议》'])
Z([3,'button-area'])
Z([3,'navigateToEid'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isAgree']]],[[7],[3,'isNavigating']]])
Z([3,'\n      确认授权\n    '])
Z([[7],[3,'showWebView']])
Z([3,'handleWebViewError'])
Z([3,'handleWebViewLoad'])
Z([[7],[3,'redirectUri']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_2=true;
var x=['./uap/mp_ecard_sdk/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_2_1()
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',1,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',2,e,s,gg)
var hU=_n('image')
_rz(z,hU,'src',3,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('view')
_rz(z,oV,'class',4,e,s,gg)
var cW=_oz(z,5,e,s,gg)
_(oV,cW)
var oX=_n('view')
_rz(z,oX,'class',6,e,s,gg)
var lY=_oz(z,7,e,s,gg)
_(oX,lY)
_(oV,oX)
_(fS,oV)
var aZ=_n('view')
_rz(z,aZ,'class',8,e,s,gg)
var t1=_oz(z,9,e,s,gg)
_(aZ,t1)
_(fS,aZ)
var e2=_n('view')
_rz(z,e2,'class',10,e,s,gg)
var b3=_n('checkbox-group')
_rz(z,b3,'bindchange',11,e,s,gg)
var o4=_mz(z,'checkbox',['checked',12,'value',1],[],e,s,gg)
_(b3,o4)
_(e2,b3)
var x5=_n('view')
var o6=_n('view')
var f7=_mz(z,'view',['bindtap',14,'style',1],[],e,s,gg)
var c8=_oz(z,16,e,s,gg)
_(f7,c8)
_(o6,f7)
var h9=_n('navigator')
_rz(z,h9,'url',17,e,s,gg)
var o0=_oz(z,18,e,s,gg)
_(h9,o0)
_(o6,h9)
var cAB=_oz(z,19,e,s,gg)
_(o6,cAB)
_(x5,o6)
var oBB=_n('view')
var lCB=_n('navigator')
_rz(z,lCB,'url',20,e,s,gg)
var aDB=_oz(z,21,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(x5,oBB)
_(e2,x5)
_(fS,e2)
var tEB=_n('view')
_rz(z,tEB,'class',22,e,s,gg)
var eFB=_mz(z,'button',['bindtap',23,'disabled',1],[],e,s,gg)
var bGB=_oz(z,25,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
_(fS,tEB)
_(xQ,fS)
}
var oR=_v()
_(r,oR)
if(_oz(z,26,e,s,gg)){oR.wxVkey=1
var oHB=_n('view')
var xIB=_mz(z,'web-view',['binderror',27,'bindload',1,'src',2],[],e,s,gg)
_(oHB,xIB)
_(oR,oHB)
}
xQ.wxXCkey=1
oR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = [$gwx59_XC_2, './uap/mp_ecard_sdk/index/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = $gwx59_XC_2( './uap/mp_ecard_sdk/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['uap/mp_ecard_sdk/index/index.wxss'] = setCssToHead([],undefined,{path:"./uap/mp_ecard_sdk/index/index.wxss"});
}