$gwx10_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_55 || [];
function gz$gwx10_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'my-inquiry'])
Z([3,'app-navigation'])
Z([a,[3,'height: '],[[7],[3,'navigationHeight']],[3,'px;']])
Z([1,true])
Z([3,'#ffffff'])
Z([3,'inquiry'])
Z(z[3])
Z([3,'switch-box'])
Z([3,'tabSwitchBind'])
Z([[7],[3,'tabSwitchKey']])
Z([[7],[3,'tabSwitch']])
Z([[2,'>'],[[6],[[7],[3,'tabSwitch']],[3,'length']],[1,0]])
Z([3,'page-cnt'])
Z([3,'swiperChange'])
Z([3,'page-swiper'])
Z([[7],[3,'tabSwitchIndex']])
Z(z[10])
Z([3,'index'])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'tabId']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'tabId']],[[7],[3,'tabSwitchKey']]])
Z([3,'appInquiry'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_55=true;
var x=['./tool-package/pages/i-inquiry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_55_1()
var xW0B=_n('view')
_rz(z,xW0B,'class',0,e,s,gg)
var fY0B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cZ0B=_mz(z,'app-navigation',['back',3,'background',1,'from',2,'home',3],[],e,s,gg)
_(fY0B,cZ0B)
_(xW0B,fY0B)
var h10B=_n('view')
_rz(z,h10B,'class',7,e,s,gg)
var o20B=_mz(z,'inquiry-tab',['bind:tabSwitch',8,'switchKey',1,'switchs',2],[],e,s,gg)
_(h10B,o20B)
_(xW0B,h10B)
var oX0B=_v()
_(xW0B,oX0B)
if(_oz(z,11,e,s,gg)){oX0B.wxVkey=1
var c30B=_n('view')
_rz(z,c30B,'class',12,e,s,gg)
var o40B=_mz(z,'swiper',['bindchange',13,'class',1,'current',2],[],e,s,gg)
var l50B=_v()
_(o40B,l50B)
var a60B=function(e80B,t70B,b90B,gg){
var xAAC=_n('swiper-item')
_rz(z,xAAC,'class',18,e80B,t70B,gg)
var oBAC=_mz(z,'inquiry-list',['tabId',19,'tabShow',1],[],e80B,t70B,gg)
_(xAAC,oBAC)
_(b90B,xAAC)
return b90B
}
l50B.wxXCkey=4
_2z(z,16,a60B,e,s,gg,l50B,'item','index','index')
_(c30B,o40B)
_(oX0B,c30B)
}
oX0B.wxXCkey=1
oX0B.wxXCkey=3
_(r,xW0B)
var fCAC=_n('app-inquiry')
_rz(z,fCAC,'id',21,e,s,gg)
_(r,fCAC)
var cDAC=_n('app-privacy-setting')
_rz(z,cDAC,'id',22,e,s,gg)
_(r,cDAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/index.wxml'] = [$gwx10_XC_55, './tool-package/pages/i-inquiry/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/index.wxml'] = $gwx10_XC_55( './tool-package/pages/i-inquiry/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/i-inquiry/index.wxss'] = setCssToHead(["body{background-color:#f7f8fc}\n.",[1],"my-inquiry{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100vh}\n.",[1],"switch-box{background-image:linear-gradient(180deg,#fff 61%,#f7f8fc);-webkit-flex-shrink:0;flex-shrink:0;height:",[0,97],"}\n.",[1],"page-cnt{-webkit-flex:1;flex:1;overflow:hidden}\n.",[1],"page-cnt,.",[1],"page-swiper{height:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tool-package/pages/i-inquiry/index.wxss:1:1)",{path:"./tool-package/pages/i-inquiry/index.wxss"});
}