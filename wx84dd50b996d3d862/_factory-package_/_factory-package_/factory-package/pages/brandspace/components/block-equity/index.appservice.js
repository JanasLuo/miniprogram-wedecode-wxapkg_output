$gwx12_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_31 || [];
function gz$gwx12_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'benefitCenterConfig']])
Z([[2,'&&'],[[6],[[7],[3,'benefitCenterConfig']],[3,'tilesSwitch']],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'tilesConfig']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageSwitch']],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageConfig']],[3,'length']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'benefitCenterConfig']],[3,'horizontalImageConfig']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_31=true;
var x=['./factory-package/pages/brandspace/components/block-equity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_31_1()
var oNJ=_v()
_(r,oNJ)
if(_oz(z,0,e,s,gg)){oNJ.wxVkey=1
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,1,e,s,gg)){xOJ.wxVkey=1
}
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,2,e,s,gg)){oPJ.wxVkey=1
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,3,e,s,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
}
xOJ.wxXCkey=1
oPJ.wxXCkey=1
}
oNJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/brandspace/components/block-equity/index.wxml'] = [$gwx12_XC_31, './factory-package/pages/brandspace/components/block-equity/index.wxml'];else __wxAppCode__['factory-package/pages/brandspace/components/block-equity/index.wxml'] = $gwx12_XC_31( './factory-package/pages/brandspace/components/block-equity/index.wxml' );
	;__wxRoute = "factory-package/pages/brandspace/components/block-equity/index";__wxRouteBegin = true;__wxAppCurrentFile__="factory-package/pages/brandspace/components/block-equity/index.js";define("factory-package/pages/brandspace/components/block-equity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var e=i(require("../../../../../utils/debounce")),t=i(require("../../../../../service/user"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{benefitCenterConfig:{type:Object,value:null},basicConfig:{type:Object,value:null}},data:{swiperAutoPlay:!0,currentIndex:0},pageLifetimes:{show:function(){this.data.swiperAutoPlay||this.setData({swiperAutoPlay:!0})},hide:function(){this.data.swiperAutoPlay&&this.setData({swiperAutoPlay:!1})}},methods:{equitySugerClick:(0,e.default)((function(e){var t=e.currentTarget.dataset.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_suger_click",{siteID:t+1}),this.equityClick(e)}),300),equitySwiperClick:(0,e.default)((function(e){var t=e.currentTarget.dataset.index;getApp().AH_STAT.Event.stat("evt","click","auto_factory_brandspace_equity_swiper_click",{siteID:t+1}),this.equityClick(e)}),300),equityClick:function(e){var i=e.currentTarget.dataset.item;if([2,3,4,5,6].includes(i.activityType)&&!t.default.getUser())return t.default.appLogin({statArgv:{source:0},nativeUrl:i.jumpUrl}),!1;i.jumpUrl&&wx.navigateTo({url:i.jumpUrl,fail:function(e){"navigateTo:fail webview count limit exceed"===e.errMsg&&wx.redirectTo({url:i.jumpUrl})}})},swiperChange:function(e){this.setData({currentIndex:e.detail.current})}}});
},{isPage:false,isComponent:true,currentFile:'factory-package/pages/brandspace/components/block-equity/index.js'});require("factory-package/pages/brandspace/components/block-equity/index.js");