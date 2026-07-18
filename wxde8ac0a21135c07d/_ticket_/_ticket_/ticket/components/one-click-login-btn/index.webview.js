$gwx78_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_60 || [];
function gz$gwx78_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'login-content '],[[2,'?:'],[[7],[3,'isCareFont']],[1,'login-content-care'],[1,'']]])
Z([3,'login-tip'])
Z([a,[3,' '],[[2,'?:'],[[7],[3,'zeroTicket']],[1,'登录后即可预约'],[1,'登录后即可下单']],[3,' ']])
Z([3,'login-btn'])
Z([3,'text'])
Z([3,'一键登录'])
Z([3,'wxMobileLogin'])
Z([[7],[3,'identification']])
Z([[7],[3,'loginBtnOpenType']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_60=true;
var x=['./ticket/components/one-click-login-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_60_1()
var oD9=_n('view')
_rz(z,oD9,'class',0,e,s,gg)
var lE9=_n('view')
_rz(z,lE9,'class',1,e,s,gg)
var aF9=_oz(z,2,e,s,gg)
_(lE9,aF9)
_(oD9,lE9)
var tG9=_n('view')
_rz(z,tG9,'class',3,e,s,gg)
var eH9=_n('text')
_rz(z,eH9,'class',4,e,s,gg)
var bI9=_oz(z,5,e,s,gg)
_(eH9,bI9)
_(tG9,eH9)
var oJ9=_mz(z,'login-btn',['bind:wxMobileLogin',6,'identification',1,'openType',2],[],e,s,gg)
_(tG9,oJ9)
_(oD9,tG9)
_(r,oD9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/one-click-login-btn/index.wxml'] = [$gwx78_XC_60, './ticket/components/one-click-login-btn/index.wxml'];else __wxAppCode__['ticket/components/one-click-login-btn/index.wxml'] = $gwx78_XC_60( './ticket/components/one-click-login-btn/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticket/components/one-click-login-btn/index.wxss'] = setCssToHead([".",[1],"login-content{font-family:PingFangSC-Medium;padding:",[0,40]," ",[0,0],";width:100%}\n.",[1],"login-content .",[1],"login-tip{color:#0d0d0d;font-size:",[0,40],";font-weight:500;line-height:",[0,56],";margin-bottom:",[0,32],";text-align:center}\n.",[1],"login-content .",[1],"login-btn{background-color:#ffc200;border-radius:",[0,48],";color:#0d0d0d;font-size:",[0,32],";font-weight:500;height:",[0,88],";line-height:",[0,88],";margin:",[0,0]," ",[0,32],";position:relative;text-align:center}\n.",[1],"login-content .",[1],"login-btn .",[1],"text{align-items:center;bottom:0;justify-content:center;left:0;position:absolute;right:0;top:0}\n.",[1],"login-content-care .",[1],"login-tip{font-size:",[0,40],";line-height:",[0,56],"}\n.",[1],"login-content-care .",[1],"login-btn{border-radius:",[0,48],";font-size:",[0,40],";height:",[0,96],";line-height:",[0,96],"}\n",],undefined,{path:"./ticket/components/one-click-login-btn/index.wxss"});
}