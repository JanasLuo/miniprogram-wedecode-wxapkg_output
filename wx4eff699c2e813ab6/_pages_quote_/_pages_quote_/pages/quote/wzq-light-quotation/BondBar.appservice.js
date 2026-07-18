$gwx6_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_54 || [];
function gz$gwx6_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_div data-v-08d6396d'])
Z([[7],[3,'bondInfo']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_54=true;
var x=['./pages/quote/wzq-light-quotation/BondBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_54_1()
var b3O=_n('view')
_rz(z,b3O,'class',0,e,s,gg)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,1,e,s,gg)){o4O.wxVkey=1
}
var x5O=_v()
_(b3O,x5O)
if(_oz(z,2,e,s,gg)){x5O.wxVkey=1
}
o4O.wxXCkey=1
x5O.wxXCkey=1
_(r,b3O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/BondBar.wxml'] = [$gwx6_XC_54, './pages/quote/wzq-light-quotation/BondBar.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/BondBar.wxml'] = $gwx6_XC_54( './pages/quote/wzq-light-quotation/BondBar.wxml' );
	;__wxRoute = "pages/quote/wzq-light-quotation/BondBar";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/wzq-light-quotation/BondBar.js";define("pages/quote/wzq-light-quotation/BondBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/wzq-light-quotation/BondBar"],{"39fa":function(t,o,e){},"9e19":function(t,o,e){var n=e("39fa");e.n(n).a},c79b:function(t,o,e){e.r(o);var n=e("a34a"),r=e.n(n),a=e("57fb"),s=e("f93b");function i(t,o,e,n,r,a,s){try{var i=t[a](s),c=i.value}catch(t){return void e(t)}i.done?o(c):Promise.resolve(c).then(n,r)}var c=null,l={inject:["hqBridge"],props:["symbol","stockType","price"],data:function(){return{bondInfo:null,colorClass:{}}},computed:{isMP:function(){return"mp"===this.hqBridge.ENV},isDebt:function(){return a.g.isTransferableDebt(this.stockType)},yjl:function(){if(this.bondInfo){var t,o;this.isDebt?(t=this.bondInfo.zxj,o=this.price):(t=this.price,o=this.bondInfo.zxj);var e=(100*(o/(100/this.bondInfo.zgj*t)-1)).toFixed(2);return this.colorClass.yjl=this.getColorClass(e),this.formatText(e)}}},created:function(){var t=this;c||(c=new a.c((function(o){return t.hqBridge.request(o)}))),this.getData()},methods:{getData:function(){var t,o=this;return(t=r.a.mark((function t(){var e,n,a,i,c,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,a=Object(s.c)("ifzqfinance/stock/notice/ConvertibleBond/".concat(o.isDebt?"getStockFromBond":"getBondFromStock","?symbol=").concat(o.symbol),"PROXY_QQ"),t.next=4,o.hqBridge.request(a);case 4:i=t.sent,c=i.data,l=Array.isArray(c)?c[0]:c,(!(null!==(e=l)&&void 0!==e&&e.zxj)||!(null!==(n=l)&&void 0!==n&&n.zdf))&&(l=null),l&&(o.colorClass.zdf=o.getColorClass(l.zdf),o.colorClass.yjl=o.getColorClass(l.yjl),o.$emit("addBondPush",l.symbol),o.hqBridge.report("hq.detail.bond_".concat(o.isDebt?"debt":"stock","_bar_show"),{stockid:o.symbol})),o.bondInfo=l||o.bondInfo,o.bondInfo&&(o.$emit("hasData"),o.heightChanged||(o.$parent.$emit("heightChange"),o.heightChanged=!0)),t.next=15;break;case 13:t.prev=13,t.t0=t.catch(0);case 15:case"end":return t.stop()}}),t,null,[[0,13]])})),function(){var o=this,e=arguments;return new Promise((function(n,r){var a=t.apply(o,e);function s(t){i(a,n,r,s,c,"next",t)}function c(t){i(a,n,r,s,c,"throw",t)}s(void 0)}))})()},updateData:function(t){var o=t.secu_quote,e=o.dqj,n=o.zdf;this.bondInfo.zxj=e||this.bondInfo.zxj,this.bondInfo.zdf=n||this.bondInfo.zdf,this.colorClass.zdf=this.getColorClass(this.bondInfo.zdf)},formatText:function(t){return/^\+/.test(t)?t:"".concat(t>0?"+":"").concat(t)},getColorClass:function(t){return 0==+t?"color-equal":t>0?"color-rise":"color-drop"},goDetail:function(t){var o=a.g.splitSymbol(t),e=o.market,n=o.scode;this.isMP?this.hqBridge.routeTo({path:"/pages/quote/quote",query:{market:e,scode:n}}):this.hqBridge.routeTo({path:"/quote/detail",query:{market:e,scode:n}}),this.hqBridge.report("hq.detail.bond_".concat(this.isDebt?"debt":"stock","_bar_click"),{stockid:this.symbol})}}},d=(e("9e19"),e("2877")),u=Object(d.a)(l,(function(){var t=this,o=(t.$createElement,t._self._c,t.bondInfo?t.formatText(t.bondInfo.zdf):null);t.$mp.data=Object.assign({},{$root:{m0:o}})}),[],!1,null,"08d6396d",null);o.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/wzq-light-quotation/BondBar-create-component",{"/pages/quote/wzq-light-quotation/BondBar-create-component":function(t,o,e){e("543d").createComponent(e("c79b"))}},[["/pages/quote/wzq-light-quotation/BondBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/wzq-light-quotation/BondBar.js'});require("pages/quote/wzq-light-quotation/BondBar.js");