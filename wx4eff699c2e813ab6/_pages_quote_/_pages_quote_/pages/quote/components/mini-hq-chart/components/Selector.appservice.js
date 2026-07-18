$gwx6_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_16 || [];
function gz$gwx6_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_16=true;
var x=['./pages/quote/components/mini-hq-chart/components/Selector.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_16_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.wxml'] = [$gwx6_XC_16, './pages/quote/components/mini-hq-chart/components/Selector.wxml'];else __wxAppCode__['pages/quote/components/mini-hq-chart/components/Selector.wxml'] = $gwx6_XC_16( './pages/quote/components/mini-hq-chart/components/Selector.wxml' );
	;__wxRoute = "pages/quote/components/mini-hq-chart/components/Selector";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/components/mini-hq-chart/components/Selector.js";define("pages/quote/components/mini-hq-chart/components/Selector.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/quote/components/mini-hq-chart/components/Selector"],{"1af0":function(t,e,p){var o=p("5a7a");p.n(o).a},"5a7a":function(t,e,p){},fd57:function(t,e,p){p.r(e);var o=p("a34a"),n=p.n(o);function i(t,e,p,o,n,i,a){try{var r=t[i](a),c=r.value}catch(t){return void p(t)}r.done?e(c):Promise.resolve(c).then(o,n)}function a(t){return function(){var e=this,p=arguments;return new Promise((function(o,n){var a=t.apply(e,p);function r(t){i(a,o,n,r,c,"next",t)}function c(t){i(a,o,n,r,c,"throw",t)}r(void 0)}))}}var r={props:["skin","type","indicators","indicator","landscape"],inject:["hqBridge"],data:function(){return{popup:{show:!1,ready:!1,flip:!1,num:1,height:0,optionMaxHeight:"",top:0,left:0,startY:0,canClick:!0}}},computed:{arrowImage:function(){return"https://st.gtimg.com/image/kline/arrow".concat("dark"===this.skin?"-dark":"",".png")},optionClass:function(){return"mins"===this.type?"option-wrapper-mins":"kline"===this.type?"ma"===this.indicators[0].key?"option-wrapper-kline-main":"option-wrapper-kline":""}},methods:{getRectForMP:function(t,e){return new Promise((function(p){wx.createSelectorQuery().in(t).select(e).boundingClientRect((function(t){p(t)})).exec()}))},onPopup:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:1;this.popup.num=e,this.popup.show=!0,this.popup.ready=!1,this.$nextTick(a(n.a.mark((function p(){var o,i,a,r,c,s,u,h,l,f,m,g,d;return n.a.wrap((function(p){for(;;)switch(p.prev=p.next){case 0:return o=t.$parent.$refs.chart,i=(o.indicatorPercent||[])[e-1],a=0,p.next=5,t.getRectForMP(t.$parent,"#chart");case 5:return r=p.sent,c=r.top,s=r.height,u=r.left,a=0===e?c:c+s*(i||.8),p.next=12,t.getRectForMP(t,"#popup");case 12:h=p.sent,l=h.height,t.popup.height=l,f=getApp().globalData.systemInfo.pixelRatio,m=f,a>t.popup.height?(t.popup.flip=!1,t.popup.top=a-t.popup.height-2*m):(g={mins:"mainIndicator",kline:"indicator"}[t.type],d=o.view.layout[g].bar.height/m,t.popup.flip=!0,t.popup.top=a+d),t.popup.left=u+4*m,t.popup.ready=!0;case 20:case"end":return p.stop()}}),p)}))))},onPopupMore:function(){var t=this;this.popup.optionMaxHeight="",this.popup.show=!0,this.popup.ready=!1,this.$nextTick(a(n.a.mark((function e(){var p,o,i,a,r,c,s,u,h,l,f,m,g;return n.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getRectForMP(t.$parent,"#moreTabItem");case 2:return p=e.sent,o=p.top,i=p.bottom,a=p.left,r=p.width,e.next=9,t.getRectForMP(t,"#popup");case 9:c=e.sent,s=c.width,u=c.height,h=wx.getWindowInfo&&wx.getWindowInfo()||wx.getSystemInfoSync(),l=h.windowHeight,f=h.statusBarHeight,m=getApp().globalData.systemInfo.pixelRatio,g=t.landscape?0:38*m,o-f-g>l-i-40*m?t.landscape?(t.popup.flip=!1,t.popup.left=a+r-s,t.popup.optionMaxHeight="".concat(o-7*m,"px"),t.popup.top=5*m):(t.popup.flip=!1,t.popup.top=Math.max(o-u,5*m),t.popup.left=a+r-s,t.popup.optionMaxHeight="".concat(o-5*m,"px")):(t.popup.flip=!0,t.popup.top=i,t.popup.left=a+r-s,t.landscape||(t.popup.optionMaxHeight="".concat(l-t.popup.top-40*m,"px"))),t.popup.ready=!0;case 17:case"end":return e.stop()}}),e)}))))},switchIndicator:function(t){this.popup.show=!1,"more"===this.type?this.$parent.switchMoreChart(t):this.$parent.switchIndicator(this.popup.num,t)}}},c=(p("1af0"),p("2877")),s=Object(c.a)(r,(function(){var t=this;t.$createElement;t._self._c,t._isMounted||(t.e0=function(t){return t.stopPropagation(),void t.preventDefault()},t.e1=function(e){t.popup.show=!1},t.e2=function(t){t.stopPropagation()},t.e3=function(e,p){var o;p=((o=arguments[arguments.length-1].currentTarget.dataset).eventParams||o["event-params"]).item,t.popup.canClick&&t.switchIndicator(p.key)})}),[],!1,null,"103a93df",null);e.default=s.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/quote/components/mini-hq-chart/components/Selector-create-component",{"pages/quote/components/mini-hq-chart/components/Selector-create-component":function(t,e,p){p("543d").createComponent(p("fd57"))}},[["pages/quote/components/mini-hq-chart/components/Selector-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/components/mini-hq-chart/components/Selector.js'});require("pages/quote/components/mini-hq-chart/components/Selector.js");