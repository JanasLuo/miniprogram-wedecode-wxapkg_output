$gwx_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_87 || [];
function gz$gwx_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_87=true;
var x=['./pages/club/component/club-car/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_87_1()
var bWU=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,bWU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/club-car/index.wxml'] = [$gwx_XC_87, './pages/club/component/club-car/index.wxml'];else __wxAppCode__['pages/club/component/club-car/index.wxml'] = $gwx_XC_87( './pages/club/component/club-car/index.wxml' );
	;__wxRoute = "pages/club/component/club-car/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/club-car/index.js";define("pages/club/component/club-car/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../../../utils/debounce.js")),n=i(require("../../../../utils/throttle.js")),a=i(require("../../../../requests/request.js"));function i(t){return t&&t.__esModule?t:{default:t}}var o,c="",s=[],u=getApp().globalData,l=u.navigationBarHeight;u.statusBarHeight;Component({properties:{topHeight:Number,currentName:{type:String,value:"",observer:"getCarInfo"},isReady:{type:Boolean,value:!1,observer:function(){var t=this;setTimeout((function(){t.readyChange()}),300)}}},data:{navigationBarHeight:l,networkAwait:!1,networkFailed:!1,current:"jump__car_A",colorCurrent:"A",alphabet:[],touching:!1,_tops:[],_anchorHeight:0,_anchorItemH:0,_anchorItemW:0,_anchorTop:0,anchorHide:!0,brandList:[],showForSale:!1,letterHei:0},lifetimes:{created:function(){this.__activityList=[]},attached:function(){},detached:function(){this.__observerExtend&&void 0!==this.__observerExtend&&this.__observerExtend.disconnect()}},pageLifetimes:{show:(o=e(t().mark((function e(){var r,n,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=this.data,n=r.currentName,a=r.brandList,this.__loaded&&"car"===n&&0===a.length&&this.getBrandList();case 2:case"end":return t.stop()}}),e,this)}))),function(){return o.apply(this,arguments)})},methods:{getBrandList:function(){var r=this;return e(t().mark((function e(){var n,i,o,c,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.default.getBrandSeariesYYClub();case 3:if(!(n=t.sent).returncode){t.next=6;break}throw n;case 6:for(s in i=n.result,o=[],c={},i.forEach((function(t){c[t.firstletter]||(c[t.firstletter]=[]),c[t.firstletter].push({brandid:t.brandid,brandimg:t.brandimg,brandname:t.brandname,bbslist:t.bbslist})})),c)o.push({firstletter:s,branditems:c[s]});u=o.map((function(t){return t.firstletter})),r.setData({brandList:o,alphabet:u},(function(){r.contentPosition()})),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(0),console.log("论坛列表品牌",t.t0);case 18:case"end":return t.stop()}}),e,null,[[0,15]])})))()},getNetWork:function(){return new Promise((function(t){wx.getNetworkType({success:function(e){"none"===e.networkType?t(!1):t(!0)}})}))},onReload:(0,r.default)((function(){var t=this;this.setData({networkFailed:!1,brandList:[]},(function(){t.getCarInfo("car")}))}),300),getCarInfo:function(r){var a=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r&&"car"===r){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,a.getNetWork();case 4:if(t.sent){t.next=8;break}return a.setData({networkFailed:!0}),t.abrupt("return");case 8:c="",a.__scrollTo=(0,n.default)(a._scrollTo,100,{}),a.__onScroll=(0,n.default)(a._onScroll,100,{}),a.getStaticBoxEle(),a.__loaded=!0;case 13:case"end":return t.stop()}}),e)})))()},contentPosition:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(!(e>3)){var r=this;setTimeout((function(){var n=wx.createSelectorQuery().in(t);n.selectAll(".list-brand__list").boundingClientRect((function(t){var e=t.map((function(t){return t.height})),n=0;e=e.map((function(t,e){return n=n+t+r.data.letterHei})),s=e})).exec(),n.select(".anchor-list").boundingClientRect((function(n){n?(r.data._anchorHeight=n.height,r.data._anchorItemH=n.height/r.data.alphabet.length,r.data._anchorItemW=n.width,r.data._anchorTop=n.top):t.contentPosition(e+1)})).exec()}),800)}},getStaticBoxEle:function(){var t=getApp().globalData.windowWidth;this.setData({letterHei:30*t/375})},onScroll:function(t){this.data.touching||this.__onScroll&&this.__onScroll(t)},_onScroll:function(t){var e=0;try{e=t.detail.scrollTop}catch(t){console.log(t)}for(var r=0,n=0;n<=s.length;n++){if(0==n&&e<s[n]){r=0;break}if(!s[n+1]){r=s.length-1;break}if(e>=s[n]&&e<s[n+1]){r=n+1;break}}this.data.colorCurrent!=this.data.alphabet[r]&&this.setData({colorCurrent:this.data.alphabet[r]})},intoViewStart:function(t){c&&clearTimeout(c),this.__scrollTo(t)},_scrollTo:function(t){var e=this.data,r=t.changedTouches[0].clientY;if(!(r<=e._anchorTop||r>=e._anchorTop+e._anchorHeight)){var n=Math.floor((r-e._anchorTop)/e._anchorItemH),a=e.alphabet[n];a!=e.current&&this.setData({current:"jump__car_".concat(a),colorCurrent:"".concat(a),touching:!0,anchorHide:!1})}},intoViewEnd:function(){var t=this;c=setTimeout((function(){clearTimeout(c),t.data.touching=!1,t.setData({touching:!1})}),1e3)},tapBrandItem:(0,r.default)((function(t){var e=t.currentTarget.dataset.item,r=e.bbslist.map((function(t){return t.bbsid}));r=r.join(","),this.triggerEvent("tapBrandItem"),wx.navigateTo({url:"/club-package/pages/club-series/index?bbsids=".concat(r,"&brandname=").concat(e.brandname)})}),300),handleSearch:function(){wx.navigateTo({url:"/club-package/pages/club-search/index"})},readyChange:function(){var r=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getBrandList();case 2:r.getStaticBoxEle(),r.__loaded=!0;case 4:case"end":return t.stop()}}),e)})))()}}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/club-car/index.js'});require("pages/club/component/club-car/index.js");