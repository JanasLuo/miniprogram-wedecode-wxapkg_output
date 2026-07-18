$gwx29_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_34 || [];
function gz$gwx29_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_34=true;
var x=['./pages/search/components_old/gift-panel/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_34_1()
var h3N=e_[x[0]].i
_ai(h3N,x[1],e_,x[0],49,2)
var o4N=_v()
_(r,o4N)
var c5N=_oz(z,1,e,s,gg)
var o6N=_gd(x[0],c5N,e_,d_)
if(o6N){
var l7N=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o4N.wxXCkey=3
o6N(l7N,l7N,o4N,gg)
gg.f=cur_globalf
}
else _w(c5N,x[0],50,14)
h3N.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components_old/gift-panel/index.wxml'] = [$gwx29_XC_34, './pages/search/components_old/gift-panel/index.wxml'];else __wxAppCode__['pages/search/components_old/gift-panel/index.wxml'] = $gwx29_XC_34( './pages/search/components_old/gift-panel/index.wxml' );
	;__wxRoute = "pages/search/components_old/gift-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components_old/gift-panel/index.js";define("pages/search/components_old/gift-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}function a(t,a){return t=(t/100).toFixed(2),a?t.split("."):t}var e=require("../../../../bases/component.js"),i=t(require("../../../../common/fe_helper.js")),n=t(require("../../../../common/toast/toast.js")),s=require("../../list/managers/report.manager.js"),r=t(require("../../models_old/search_sales.js")),o=require("../../path.js"),d=getApp().debug("促销搜索 - 赠品选择"),h={DISCOUNT:1,GIFT:2,"3C":3},u={UNCHECKED:1,CHECKED:2,DISABLED:3,LIMITED:4};new e.JDComponent({properties:{unfold:{type:Boolean,value:!1},prevParams:{type:Object,value:{actId:0,gifts:{canSelectedGiftNum:0,manGiftSkus:[]},tips:"",type:0,promoType:-1,sip:"",promotionTag:""}},cartTotal:{type:Object,value:{factPrice:"0.00",totalPrice:"0.00",promoTitle:"",manGiftSkus:[],mzsuit:{}},observer:"observerCartTotalChange"}},data:{loading:!1,firstShowPanel:!1,renderNum:0,TYPE:h,STATUS:u,type:0,d:{manGiftSkus:[]},num:0,soldOut:{},checkInfo:{},limited:{}},ready:function(){this.PtagConstants=o.Ptag,this.initComponent()},methods:{observerCartTotalChange:function(t,a){0!=Object.keys(t).length&&0!=t.manGiftSkus.length&&this.updateManGiftSkus(t)},initComponent:function(){this.onTapItem=i.throttle(this.onTapItem,500),this.onConfirm=i.throttle(this.onConfirm,500);var t=this.data.prevParams.actId;this.pid=t},updateStock:function(t){var a=this;o.searchResult.getStockPrice(t,function(t,e){if(e){var i=e.stock,n=void 0===i?{}:i,s={};for(var r in n)s[r]="无货"==n[r].status;a.setData({soldOut:s})}})},updateCheckedNum:function(){var t=this.data.checkInfo,a={},e=0;if(this.data.type==h["3C"])for(var i in t)for(var n in t[i])t[i][n]==u.CHECKED&&e++;else{for(var s in t)t[s]==u.CHECKED&&e++;var r=this.data.d.canSelectedGiftNum;if(e==r&&r>1)for(var o in t)t[o]!=u.CHECKED&&(a[o]=!0)}this.setData({num:e,limited:a})},updateManGiftSkus:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(0!=Object.keys(t).length){var e=this.data.checkInfo,n=[],s=this.data.prevParams.promotionTag,r=void 0===s?"":s;t.mzsuit.manGiftSkus.forEach(function(t){t.image_=i.getImg(t.image,150),t.price_=a(t.promoPrice,!0),e[t.id]=t.giftSelectState,n.push(t.id)}),this.data.prevParams.type==h.DISCOUNT&&n.length&&this.updateStock(n);var o=!(1!=t.mzsuit.isAchieved||1!=t.mzsuit.checkType||"2"==r),d=this.data.renderNum,u=this.data.firstShowPanel;o&&(this.data.firstShowPanel&&2==d?(o=!1,d=2):(u=!0,d+=1)),this.setData({firstShowPanel:u,renderNum:d,checkInfo:e,unfold:o,d:{canSelectedGiftNum:t.mzsuit.canSelectedGiftNum,manGiftSkus:t.mzsuit.manGiftSkus}}),this.updateCheckedNum()}},setLoadingState:function(t){this.setData({loading:t})},onCheck:function(t){},onTapItem:function(t){var a=t.currentTarget.dataset,e=a.sku,i=a.status;if(i!=u.DISABLED&&!this.data.soldOut[e]){var n=this.data.checkInfo;if(this.data.type!=h["3C"]){var r=this.data.d.canSelectedGiftNum;if(i!=u.LIMITED){if(n[e]==u.CHECKED)n[e]=u.UNCHECKED,(0,s.reportClick)("CLICK_SP_COUNT_MODAL_UNSELECT");else if(1==r){(0,s.reportClick)("CLICK_SP_COUNT_MODAL_SELECT");for(var o in n)n[o]==u.CHECKED&&(n[o]=u.UNCHECKED,(0,s.reportClick)("CLICK_SP_COUNT_MODAL_UNSELECT"));n[e]=u.CHECKED}else r>1&&(n[e]=u.CHECKED);this.setData({checkInfo:n}),this.updateCheckedNum()}}}},onConfirm:function(t){var a=this,e=this.data.checkInfo,i=function(t){return a.setLoadingState(0),n.show({icon:n.ICON.WARNING,content:t.toString()})},o=function(t){d("addCmdy / rmvCmdy",t),a.setLoadingState(!1)},c=function(t){d("addCmdy / rmvCmdy",t),a.setLoadingState(!1),(0,s.reportClick)("CLICK_SP_COUNT_MODAL_CONFIRM"),getApp().event.emit("updataSalesSubTotalView",t),a.setData({unfold:!1})};if(this.data.type==h["3C"]);else{if(this.data.num>0){this.setLoadingState(!0);var f=[];for(var C in e)e[C]==u.CHECKED&&f.push([C,0,1,C,15,this.pid,0].join(","));var m=this.data.prevParams.promotionTag||"";return f.length?r.addGiftToCart(this.pid,f.join("$"),this.data.prevParams.sip,"",m,"1").then(c).catch(i):o()}var p=[],l=0;this.data.d.manGiftSkus.forEach(function(t){t.giftSelectState==u.CHECKED&&(l+=1,p.push([t.id,0,1,t.id,16,a.pid,0].join(",")))});var v=1===l&&this.data&&this.data.prevParams&&"1"===this.data.prevParams.sip?"1":"";if(p.length){this.setLoadingState(!0);var S=this.data.prevParams.promotionTag||"";r.rmGiftToCart(this.pid,p.join("$"),this.data.prevParams.sip,v,"",S,"1").then(c).catch(i)}else this.setData({unfold:!1}),o()}},onTapClose:function(){(0,s.reportClick)("CLICK_SP_COUNT_MODAL_CLOSE"),this.setData({unfold:!1}),this.onConfirm()}}});
},{isPage:false,isComponent:true,currentFile:'pages/search/components_old/gift-panel/index.js'});require("pages/search/components_old/gift-panel/index.js");