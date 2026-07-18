$gwx42_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_35 || [];
function gz$gwx42_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_35=true;
var x=['./asyncCommonPackage/608d.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_35_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/608d.wxml'] = [$gwx42_XC_35, './asyncCommonPackage/608d.wxml'];else __wxAppCode__['asyncCommonPackage/608d.wxml'] = $gwx42_XC_35( './asyncCommonPackage/608d.wxml' );
	;__wxRoute = "asyncCommonPackage/608d";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/608d.js";define("asyncCommonPackage/608d.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../@babel/runtime/helpers/typeof"),n=require("./_api.js").qw.getApp,i=require("./_api.js").qw.Component;n().yx_req("./913d.js");var e=function(n,i){if(n&&n.__esModule)return n;if(null===n||"object"!=t(n)&&"function"!=typeof n)return{default:n};var e=function(t){if("function"!=typeof WeakMap)return null;var n=new WeakMap,i=new WeakMap;return function(t){return t?i:n}(t)}(i);if(e&&e.has(n))return e.get(n);var a={__proto__:null},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in n)if("default"!==r&&{}.hasOwnProperty.call(n,r)){var s=o?Object.getOwnPropertyDescriptor(n,r):null;s&&(s.get||s.set)?Object.defineProperty(a,r,s):a[r]=n[r]}return a.default=n,e&&e.set(n,a),a}(n().yx_req("./2514.js")),a=n().yx_req("./2ed2.js"),o=n().yx_req("./76a9.js"),r=n().yx_req("./b8a1.js")(i);for(var s=[],c=0;c<3;c++)s.push(c+1);var d=["pages/index/index","pages/categorySkuList/index","pages/cart/index","pages/userCenter/index"],u=["pages/index/index","pages/categorySkuList/index","pages/userCenter/index"];r({data:{style:"",items:s},properties:{route:String,pageCount:Number,x:{type:String,observer:function(t){},value:""},y:{type:String,observer:function(t){},value:""},cartId:{type:String,value:"1",observer:function(){}},iconPosition:{type:String,value:0}},ready:function(){this.cartIconRect={},this.animationYF=o.createAnimation({timingFunction:"linear"}),this.animationXF=o.createAnimation({timingFunction:"linear"}),this.sysInfo=n().$systemInfo.getSystemInfo()},attached:function(){this.addCartBindThis||(this.addCartBindThis=this.addCart.bind(this)),e.default.on(e.CONTANTS.ADD_CART_ANIMATION,this.addCartBindThis),this.index=0,this.animationObj={}},detached:function(){e.default.off(e.CONTANTS.ADD_CART_ANIMATION,this.addCartBindThis)},methods:{setTimeoutES6:function(t){return new Promise((function(n){setTimeout((function(){n()}),t)}))},getCartIcon:function(){var t=this,n=this.data.iconPosition;return new Promise((function(i){var e,a;t.cartIconRect&&t.cartIconRect[n]?i():o.createSelectorQuery().in((null==(e=t.page)||null==(a=e.page)?void 0:a.$rootComp)||t.page).select(".cart-icon_symbol >>> #"+(t.data.cartId||"cart-icon")).boundingClientRect((function(e){t.cartIconRect||(t.cartIconRect={}),t.cartIconRect[n]=e,i()})).exec()}))},addCart:function(t){var i,e=this,o=n().page();if((null==o?void 0:o.route)===this.data.route&&(null==o?void 0:o._pageCount)===this.data.pageCount)if(this.page=o,null!=t&&null!=(i=t.touches)&&i[0]){n().$cart.cartAnimationStart();var r=t.touches[0],s=r.clientX,c=r.clientY;this.getCartIcon().then((function(){e.initBallPosition({x:s,y:c})}))}else a.log.warn("animationDrop","触发addCart没有e?.touches?.[0]数据",t)},initBallPosition:function(t){var n=t.x,i=t.y,e=this.initEndPosition(),a=e.left,o=e.top;this.creatAnimationApi({x:n,y:i,endX:a,endY:o})},initEndPosition:function(){try{var t=o.getSystemInfoSync(),n=this.sysInfo.windowHeight||t.windowHeight,i=this.sysInfo.windowWidth||t.windowWidth,e=this.sysInfo.safeArea||t.safeArea,r="",s="",c=-1!==u.indexOf(this.data.route);if(this.cartIconRect&&this.cartIconRect[this.data.iconPosition]){var h=this.cartIconRect[this.data.iconPosition];s=h.left+h.width/3,r=h.top+h.height/3}else!c&&d&&d.length&&-1!==d.indexOf(this.data.route)?(r=(e&&e.height?e.height:n)-10,s=i/5*3.4,this.cartIconRect[this.data.iconPosition]={top:r,left:s,height:0,width:0}):(-1===d.indexOf(this.data.route)&&a.log.warn("animationDrop","没有找到对应的购物车组件",this.page&&this.page.route),s="default");return{left:s,top:r}}catch(t){a.log.info("sysInfo get error 上报终端信息, "+o.getSystemInfoSync())}},creatAnimationApi:function(t){var i,e=this,o=t.x,r=t.y,s=t.endX,c=t.endY;if(this.index=this.index%3+1,"default"!==s){var d,u=parseInt(o,10),h=parseInt(r,10),f=parseInt(s,10),l=parseInt(c,10);try{d=comp}catch(t){}var p=[{translate3d:[u,h,0],opacity:1},{translate3d:[.99*(f-u)+u,.99*(l-h)+h,0],opacity:1,offset:.95},{translate3d:[f,l,0],opacity:0}];n().$systemInfo.isIOS()&&(p=[{left:u+"px",top:h+"px",opacity:.5},{left:f+"px",top:l+"px",opacity:.5}]);var g="#animation-drop-"+this.index;if(this.animationObj[g])n().$cart.cartAnimationDone();else if("function"==typeof(this.animate||(null==(i=d)?void 0:i.animate))){var y;this.animationObj[g]=!0;var m=Math.abs(f-u),v=Math.abs(l-h),I=Math.round(Math.sqrt(Math.pow(m,2)+Math.pow(v,2)));(this.animate||(null==(y=d)?void 0:y.animate))(g,p,.8*I,(function(){var t;(e.clearAnimation||(null==(t=d)?void 0:t.clearAnimation))(g,(function(){e.animationObj[g]=!1,a.log.info("animationDrop","drop",g),n().$cart.cartAnimationDone()}))}))}else n().$cart.cartAnimationDone()}else n().$cart.cartAnimationDone({notShowAnimation:!0})},onAnimationDone:function(){n().$cart.cartAnimationDone()}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/608d.js'});require("asyncCommonPackage/608d.js");