$gwx64_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_98 || [];
function gz$gwx64_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[2,'?:'],[[7],[3,'isAddressFixed']],[1,'c6e035'],[1,'c52503']])
Z([[8],'tap',[[8],'en',[1,'onCellClick']]])
Z([1,true])
Z([[2,'||'],[[7],[3,'labelTitle']],[1,'联系人']])
Z([3,'c1632'])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_98=true;
var x=['./packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_98_1()
var xIW=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'customClass',2,'data-t',3,'isLink',4,'title',5,'titleClass',6],[],e,s,gg)
_(r,xIW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.wxml'] = [$gwx64_XC_98, './packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.wxml'];else __wxAppCode__['packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.wxml'] = $gwx64_XC_98( './packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.wxml' );
	;__wxRoute = "packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.js";define("packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("h3xq",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{URSu:function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var a=r("bb6g"),s=a.__importDefault(r("h9bJ")),n=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,s.default)(e)?(r=a.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){r[e]=n(r[e],t[e])}),r):"object"!=typeof t||null===t?a.__assign(a.__assign({},e),t):(r=a.__assign({},e),a.__spreadArray([],Object.keys(r).concat(Object.keys(t)),!0).reduce(function(e,s){var l;return a.__assign(a.__assign({},e),((l={})[s]=n(r[s],t[s]),l))},{}));var r};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var r=e[0];return"object"!=typeof r?r:(0,s.default)(r)?a.__spreadArray([],r,!0):a.__assign({},r)}return e.reduce(function(e,t){return null==e?a.__assign(a.__assign({},e),t):"object"!=typeof e?e:n(e,t)})}},h3xq:function(e,t,r){r.r(t);var a=r("nKXO"),s=r.n(a),n=r("w/BL"),l={props:{item:Object,labelTitle:String,isAddressFixed:Boolean},data:()=>({value:{}}),watch:{item:{handler(e){var{userName:t,telephone:r}=e||{};!s.a.isEmpty(e)&&t&&r?this.value={class:"contact-cell__value--black",text:t+" "+r}:this.value={class:"contact-cell__value--gray",text:"请添加联系人"}},immediate:!0}},methods:{onCellClick(e){this.$emit("cell-click",e),this.onLogger()},onLogger(){"请添加联系人"===this.value.text?Object(n.g)():Object(n.e)()}},ud:!0},c=r("9ZMt");t.default=c.default.component(l)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.js'});require("packages/goods-minor/rt/ext-tee-wsc-goods-sku-order-core-local/components/ContactCell.js");