$gwx63_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_73 || [];
function gz$gwx63_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLadderGroupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_73=true;
var x=['./packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_73_1()
var xIP=_v()
_(r,xIP)
if(_oz(z,0,e,s,gg)){xIP.wxVkey=1
}
xIP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = [$gwx63_XC_73, './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = $gwx63_XC_73( './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js";define("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("C0vF",Object.assign({},require("~/v.js").modules,{C0vF:function(e,r,i){i.r(r);var t=i("Fcif"),s=i("NHEX"),a=i.n(s),d=i("jmjq"),u=i.n(d),c={props:{opt:Object},data:()=>({isLadderGroupon:!1,ladderList:[],curLadder:-1}),watch:{opt:{handler(){this.init()},immediate:!0}},methods:{init(){this.isLadderGroupon=!!this.opt.ladderGroupOn&&"ladderGroupOn"===this.opt.activityName,this.ladderList=this.getLadderList(),this.setPluginsData()},getLadderList(){var{skuId:e,ladderGroupOn:r,noneSku:i}=this.opt,s=a()(r,"ladderList",{});if(!1==!!e&&!i){var d=(e=>{var r={};return Object.keys(e).forEach(i=>{e[i].forEach(e=>{r[e.scale]?r[e.scale].push(e.skuPrice):r[e.scale]=[e.skuPrice]})}),r})(s);return Object.keys(d).map(e=>{var r=d[e],i=Math.max(...r),t=Math.min(...r);return i===t?{scale:e,skuPriceString:u()(t)}:{scale:e,skuPriceString:u()(t)+"起"}})}var c=s[e];return c&&c.length?c.map(e=>Object(t.a)({},e,{skuPriceString:u()(e.skuPrice)})):[]},getValidteMessage(){return this.isLadderGroupon&&-1===this.curLadder?{ladderGroupOn:"请选择拼团类型"}:{}},setPluginsData(){var{noneSku:e,selectedSkuComb:r,ladderGroupOn:i}=this.opt;if(i)if(this.isLadderGroupon){var t={},s=!e&&null===r,a={showPriceRange:-1===this.curLadder};-1===this.curLadder||s||(t.ladderGroupOn={scale:this.ladderList[this.curLadder].scale},a={price:this.ladderList[this.curLadder].skuPrice,minPrice:this.ladderList[this.curLadder].skuPrice,maxPrice:this.ladderList[this.curLadder].skuPrice,showPriceRange:!1}),this.$emit("change",{name:"ladderGroupOn",priority:50,pluginsResult:t,invalidMessage:this.getValidteMessage(),view:a})}else this.$emit("change",{name:"ladderGroupOn",priority:50,view:{}})},onSelect(e){this.isSelect=!0,this.curLadder===e?this.curLadder=-1:this.curLadder=e,this.setPluginsData()}},ud:!0},n=i("9ZMt");r.default=n.default.component(c)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js'});require("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js");