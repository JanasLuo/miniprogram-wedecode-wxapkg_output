$gwx46_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_105 || [];
function gz$gwx46_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'jumpToPage'])
Z([3,'full-screen-img'])
Z([3,'widthFix'])
Z([[7],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_105=true;
var x=['./pepper/pages/middlePage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_105_1()
var aT8B=_v()
_(r,aT8B)
if(_oz(z,0,e,s,gg)){aT8B.wxVkey=1
var tU8B=_mz(z,'image',['bindtap',1,'class',1,'mode',2,'src',3],[],e,s,gg)
_(aT8B,tU8B)
}
var eV8B=_n('weapp-comp-privacy')
_(r,eV8B)
aT8B.wxXCkey=1
aT8B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_105";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/middlePage/index.wxml'] = [$gwx46_XC_105, './pepper/pages/middlePage/index.wxml'];else __wxAppCode__['pepper/pages/middlePage/index.wxml'] = $gwx46_XC_105( './pepper/pages/middlePage/index.wxml' );
	;__wxRoute = "pepper/pages/middlePage/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/middlePage/index.js";define("pepper/pages/middlePage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../router/const"),t=require("../../services/statistics/owl/index"),r=require("../../utils/path"),a=require("../../services/statistics/lx/index"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,a.MetricsPageWrapper)({data:{toPath:"",toAppId:"",imageUrl:"",type:null},onLoad:function(e){this.parseQuery(e)},parseQuery:function(e){var t=(0,r.getQueryParams)(e),a=t.toPath,o=t.type,i=t.imageUrl,p=t.toAppId;this.setData({toPath:a?decodeURIComponent(a):"",type:o?Number(o):null,imageUrl:i?decodeURIComponent(i):"https://p0.meituan.net/ingee/5abc9bfea5fc8390d62fcd2b8a67da7e2955585.png",toAppId:p})},jumpToPage:function(){var e=this,t=this.data,r=t.toAppId,a=t.toPath;r?o.navigateToMiniProgram({appId:r,path:a}):o.redirectTo({url:this.data.toPath,fail:function(t){e.gotoHome(),e.reportError(t)}})},gotoHome:function(){o.switchTab({url:e.Routes.home})},reportError:function(e){t.OwlReport.errorReport({name:"MiddlePage Error",error:e,level:t.LEVEL.ERROR})}},i);
},{isPage:true,isComponent:true,currentFile:'pepper/pages/middlePage/index.js'});require("pepper/pages/middlePage/index.js");