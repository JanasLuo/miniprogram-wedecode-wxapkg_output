$gwx3_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
function gz$gwx3_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'登录'])
Z([3,'login-box'])
Z([3,'login__head'])
Z([3,'login__head__title'])
Z([3,'请输入验证码'])
Z([3,'login__head__subtitle'])
Z([a,[3,'验证码已通过短信发送至'],[[7],[3,'phoneStr']]])
Z([3,'login__input'])
Z([3,'cinPhoneCode'])
Z([3,'login__input__item'])
Z([3,'6'])
Z([3,'请输入验证码'])
Z([3,'color: #C5CAD4'])
Z([3,'number'])
Z([[7],[3,'phoneCode']])
Z([3,'login__input__sub'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isTiming']]],[[2,'==='],[[7],[3,'countDown']],[1,60]]])
Z([3,'getCode'])
Z([3,'login__code'])
Z([3,' 重新发送 '])
Z([a,[[7],[3,'countDown']],[3,'s']])
Z([3,'checkRead'])
Z([3,'login-tips'])
Z([3,'check-radio'])
Z([a,[3,'/image/icon-newcheckbox-'],[[2,'?:'],[[7],[3,'isChecked']],[1,'light'],[1,'dark']],[3,'@2x.png']])
Z([3,'我已阅读并同意'])
Z([3,'navigatorTo'])
Z([3,'navigator'])
Z([3,'https://mobile.app.autohome.com.cn/usereg_v7.4.0/static/register_protocol.html'])
Z([3,'用户协议'])
Z([3,'和'])
Z(z[28])
Z(z[29])
Z([3,'https://quickapp-h5.autohome.com.cn/protocols'])
Z([3,'隐私政策'])
Z([[7],[3,'noauth']])
Z([3,'tapLoginAction'])
Z([a,[3,'login-submit '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isChecked']]],[[2,'<'],[[6],[[7],[3,'phoneCode']],[3,'length']],[1,6]]],[1,'login-submit--disable'],[1,'']]])
Z([3,' 登录 '])
Z([3,'getUserInfo'])
Z([a,z[39][1],z[39][2]])
Z([[2,'||'],[[2,'!'],[[7],[3,'isChecked']]],[[2,'<'],[[6],[[7],[3,'phoneCode']],[3,'length']],[1,6]]])
Z(z[40])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_42=true;
var x=['./view/login/check-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_42_1()
var c0EB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,c0EB)
var hAFB=_n('view')
_rz(z,hAFB,'class',3,e,s,gg)
var cCFB=_n('view')
_rz(z,cCFB,'class',4,e,s,gg)
var oDFB=_n('view')
_rz(z,oDFB,'class',5,e,s,gg)
var lEFB=_oz(z,6,e,s,gg)
_(oDFB,lEFB)
_(cCFB,oDFB)
var aFFB=_n('view')
_rz(z,aFFB,'class',7,e,s,gg)
var tGFB=_oz(z,8,e,s,gg)
_(aFFB,tGFB)
_(cCFB,aFFB)
_(hAFB,cCFB)
var eHFB=_n('view')
_rz(z,eHFB,'class',9,e,s,gg)
var bIFB=_mz(z,'input',['bindinput',10,'class',1,'maxlength',2,'placeholder',3,'placeholderStyle',4,'type',5,'value',6],[],e,s,gg)
_(eHFB,bIFB)
var oJFB=_n('view')
_rz(z,oJFB,'class',17,e,s,gg)
var xKFB=_v()
_(oJFB,xKFB)
if(_oz(z,18,e,s,gg)){xKFB.wxVkey=1
var oLFB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var fMFB=_oz(z,21,e,s,gg)
_(oLFB,fMFB)
_(xKFB,oLFB)
}
else{xKFB.wxVkey=2
var cNFB=_n('view')
var hOFB=_oz(z,22,e,s,gg)
_(cNFB,hOFB)
_(xKFB,cNFB)
}
xKFB.wxXCkey=1
_(eHFB,oJFB)
_(hAFB,eHFB)
var oPFB=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var cQFB=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(oPFB,cQFB)
var oRFB=_n('view')
var lSFB=_oz(z,27,e,s,gg)
_(oRFB,lSFB)
_(oPFB,oRFB)
var aTFB=_mz(z,'view',['catchtap',28,'class',1,'data-url',2],[],e,s,gg)
var tUFB=_oz(z,31,e,s,gg)
_(aTFB,tUFB)
_(oPFB,aTFB)
var eVFB=_n('view')
var bWFB=_oz(z,32,e,s,gg)
_(eVFB,bWFB)
_(oPFB,eVFB)
var oXFB=_mz(z,'view',['catchtap',33,'class',1,'data-url',2],[],e,s,gg)
var xYFB=_oz(z,36,e,s,gg)
_(oXFB,xYFB)
_(oPFB,oXFB)
_(hAFB,oPFB)
var oBFB=_v()
_(hAFB,oBFB)
if(_oz(z,37,e,s,gg)){oBFB.wxVkey=1
var oZFB=_mz(z,'view',['bindtap',38,'class',1],[],e,s,gg)
var f1FB=_oz(z,40,e,s,gg)
_(oZFB,f1FB)
_(oBFB,oZFB)
}
else{oBFB.wxVkey=2
var c2FB=_mz(z,'view',['bindtap',41,'class',1,'disabled',2],[],e,s,gg)
var h3FB=_oz(z,44,e,s,gg)
_(c2FB,h3FB)
_(oBFB,c2FB)
}
oBFB.wxXCkey=1
_(r,hAFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/check-code/index.wxml'] = [$gwx3_XC_42, './view/login/check-code/index.wxml'];else __wxAppCode__['view/login/check-code/index.wxml'] = $gwx3_XC_42( './view/login/check-code/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/login/check-code/index.wxss'] = setCssToHead([[2,"./view/login/login.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./view/login/check-code/index.wxss:1:38)",{path:"./view/login/check-code/index.wxss"});
}