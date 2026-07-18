$gwx_XC_92=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_92 || [];
function gz$gwx_XC_92_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_92_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_92_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_92_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'swipers']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_92_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_92_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_92=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_92=true;
var x=['./pages/club/component/operate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_92_1()
var cWV=_v()
_(r,cWV)
if(_oz(z,0,e,s,gg)){cWV.wxVkey=1
}
cWV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_92";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_92();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/operate/index.wxml'] = [$gwx_XC_92, './pages/club/component/operate/index.wxml'];else __wxAppCode__['pages/club/component/operate/index.wxml'] = $gwx_XC_92( './pages/club/component/operate/index.wxml' );
	;__wxRoute = "pages/club/component/operate/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/operate/index.js";define("pages/club/component/operate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e},a=require("../../../../utils/ImageCommon.js");Component({properties:{},data:{swipers:[],currentIndex:0},lifetimes:{attached:function(){this.handleBaseInfo()}},methods:{handleBaseInfo:function(){var e=[{img:a.ImageCommon.ConvartImage("https://z.autoimg.cn/miniprogram_service/wxapp/club/club-operate-1.png","334x262_0_q100_c42_"),url:"/tool-package/pages/fuelcharging/index"},{img:a.ImageCommon.ConvartImage("https://z.autoimg.cn/miniprogram_service/wxapp/club/club-operate-2.png","334x262_0_q100_c42_"),url:"/view/wxpay/h5/index?returnUrl=https://dealer.m.autohome.com.cn/jiajiago/cargoods?no-header=true&pvareaid=6860088"}];this.setData({swipers:e,rightTop:a.ImageCommon.ConvartImage("https://z.autoimg.cn/miniprogram_service/wxapp/club/club-operate-5.png","334x122_0_q100_c42_"),rightBottom:a.ImageCommon.ConvartImage("https://z.autoimg.cn/miniprogram_service/wxapp/club/club-operate-4.png","334x122_0_q100_c42_")})},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:t})},tapSwiper:(0,t.default)((function(e){var t=e.currentTarget.dataset,a=t.item,i=t.index;console.log(i,a),getApp().ah_stat().Event.stat("evt","click","auto_mini_bbs_ycyh_click"),wx.navigateTo({url:a.url})}),300),tapOperate:(0,t.default)((function(e){var t=e.currentTarget.dataset.operate,a="";4==t?(getApp().ah_stat().Event.stat("evt","click","auto_mini_bbs_flzx_click"),a="/activity-package/welfare/index/index"):5==t&&(getApp().ah_stat().Event.stat("evt","click","auto_mini_bbs_cyq_click"),a="/publicPackage/pages/guide-contact-list/index"),wx.navigateTo({url:a})}),300)}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/operate/index.js'});require("pages/club/component/operate/index.js");