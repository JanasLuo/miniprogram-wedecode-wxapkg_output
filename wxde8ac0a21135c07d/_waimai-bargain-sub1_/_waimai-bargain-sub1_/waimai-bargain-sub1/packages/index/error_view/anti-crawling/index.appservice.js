$gwx48_XC_109=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_109 || [];
function gz$gwx48_XC_109_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_109_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_109_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_109_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'errorview errorview-fixed'])
Z([3,'img'])
Z([[7],[3,'icon']])
Z([3,'width:100%; height:100%'])
Z([[2,'&&'],[[7],[3,'versionCheck']],[[7],[3,'token']]])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_109_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_109_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_109=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_109=true;
var x=['./waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_109_1()
var oD3=_n('view')
_rz(z,oD3,'class',0,e,s,gg)
var cF3=_mz(z,'image',['class',1,'src',1,'style',2],[],e,s,gg)
_(oD3,cF3)
var fE3=_v()
_(oD3,fE3)
if(_oz(z,4,e,s,gg)){fE3.wxVkey=1
}
fE3.wxXCkey=1
_(r,oD3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_109";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_109();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.wxml'] = [$gwx48_XC_109, './waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.wxml'] = $gwx48_XC_109( './waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/packages/index/error_view/anti-crawling/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.js";define("waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../adapter/base/baseComponent/index.js"),t=e(require("../../../../adapter/globalData/globalPHF.js")),n=e(require("../../../../utils/version-compare.js")),i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});(0,a.baseComponent)({lifetimes:{attached:function(){var e=i.getSystemInfoSync(),a=!0,o="";if(null!=e&&e.mscVersion)return!0;if("undefined"!=typeof mmp){var r,s,c=null==e||null===(r=e.app)||void 0===r?void 0:r.toLocaleLowerCase(),l=null==e||null===(s=e.platform)||void 0===s?void 0:s.toLocaleLowerCase();"group"===c?(o="美团",a=(0,n.default)(null==e?void 0:e.mmpSDKVersion,"1.12.0")):"waimai"===c&&(o="外卖",a=(0,n.default)(null==e?void 0:e.mmpSDKVersion,"ios"===l?"1.14.0":"1.12.0"))}var p=(t.default.mmb.getLoginInfoSync()||{}).token,u=a?"https://p0.meituan.net/travelcube/bc0fc0cb21f12d9f5b20494e68b45fc245440.png":"https://p1.meituan.net/travelcube/cc47a99a5b2e552a2724a3d423311ad421672.png",d=a?"请求过于频繁，暂无法访问":"您的".concat(o,"APP版本过低，需升级最新版本再访问");this.setData({versionCheck:a,icon:u,desc:d,token:p})}},data:{versionCheck:!0,icon:"",desc:"",token:""},methods:{goCustomerService:function(){var e=this.data.token,a=encodeURIComponent("https://kf.dianping.com/csCenter/access/waimai_portal_waimaiXCX?accessToken="+e+"&appVer=9.4.10");i.navigateTo({url:"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&redirectUrl=".concat(a)})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.js'});require("waimai-bargain-sub1/packages/index/error_view/anti-crawling/index.js");