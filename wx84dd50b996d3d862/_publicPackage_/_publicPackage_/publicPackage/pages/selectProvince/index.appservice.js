$gwx1_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_20 || [];
function gz$gwx1_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_20=true;
var x=['./publicPackage/pages/selectProvince/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectProvince/index.wxml'] = [$gwx1_XC_20, './publicPackage/pages/selectProvince/index.wxml'];else __wxAppCode__['publicPackage/pages/selectProvince/index.wxml'] = $gwx1_XC_20( './publicPackage/pages/selectProvince/index.wxml' );
	;__wxRoute = "publicPackage/pages/selectProvince/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/selectProvince/index.js";define("publicPackage/pages/selectProvince/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../cityData.js"),e=a(require("../../../utils/debounce.js")),n=a(require("../../../utils/throttle.js"));function a(t){return t&&t.__esModule?t:{default:t}}var i=getApp(),r=i.AH_STAT,o=i.globalData.isIphoneX,c="";Page({data:{isIphoneX:o,letterData:t.letterData,provinces:t.cityData,current:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0},onLoad:function(t){r.Event.stat("evt","pv","auto_mini_tools_select_province_pv",t),c="",this.__scrollTo=(0,n.default)(this._scrollTo,100,{}),this.__onScroll=(0,n.default)(this._onScroll,100,{}),this.handleCityData(t)},onReady:function(){},onScroll:function(t){this.data.touching||this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){}var n=this.data,a=n._tops,i=n.alphabet,r=e,o="";if(r<a[0])o=i[0];else for(var c=0,l=a.length;c<l-1;c++)r>=a[c]&&r<a[c+1]&&(o=i[c]);o||(o=i[i.length-1]),o!=n.current&&this.setData({current:o})},intoViewStart:function(t){c&&clearTimeout(c),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data;this.data.touching=!0;var n=t.changedTouches[0].clientY;if(!(n<=e._anchorTop||n>=e._anchorTop+e._anchorHeight)){var a=Math.floor((n-e._anchorTop)/e._anchorItemH),i=e.alphabet[a];i!=e.current&&this.setData({current:i,intoView:i,touching:!0})}},intoViewEnd:function(){var t=this;c=setTimeout((function(){clearTimeout(c),t.data.touching=!1,t.setData({touching:!1})}),500)},tapProvince:(0,e.default)((function(t){var e=this.options,n=e.sendname,a=e.renderKey,i=e.selectProvince;n=n||"",a=a||"";var r=t.currentTarget.dataset,o=r.pid,c=r.pname;if(i){var l=getCurrentPages();return l[l.length-2].setData({selectProvince:{provinceid:o,provincename:c}}),void wx.navigateBack()}wx.navigateTo({url:"/publicPackage/pages/selectCity/index?sendname=".concat(n,"&renderKey=").concat(a,"&provinceid=").concat(o,"&provincename=").concat(c)})}),300),handleCityData:function(t){var e=this,n=this.data,a=n.letterData,i=n.provinces;if("finance"===t.sendname){var r=getCurrentPages(),o=r[r.length-2].data.buyCarCity,c=o.citys,l=o.pickCityList,s=[];c.length>0?s=c.map((function(t){var e=Object.keys(t)[0];return parseInt(e)})):l&&l.length>0&&(s=l.map((function(t){return t.provinceId}))),s&&s.length>0&&(i=i.map((function(t){return t.list=t.list.filter((function(t){return s.indexOf(t.id)>=0})),t})).filter((function(t){return t.list.length>0})),a=i.map((function(t){return t.into})))}this.setData({provinces:i,letterData:a},(function(){var t=e,n=wx.createSelectorQuery();t.setData({alphabet:a},(function(){n.selectAll(".pro-list__letter").boundingClientRect((function(e){var n=e.map((function(t){return t.top}));t.data._tops=n})).exec(),n.select(".anchor-list").boundingClientRect((function(e){t.data._anchorHeight=e.height,t.data._anchorItemH=e.height/t.data.alphabet.length,t.data._anchorItemW=e.width,t.data._anchorTop=e.top})).exec()}))}))}});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/selectProvince/index.js'});require("publicPackage/pages/selectProvince/index.js");