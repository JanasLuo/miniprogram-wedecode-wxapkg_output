$gwx7_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_56 || [];
function gz$gwx7_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'_span']],[1,'data-v-b9d7fab6']],[1,'left-span']],[[2,'+'],[1,'left-span-'],[[7],[3,'env']]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e0']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'isShowTip']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_56=true;
var x=['./pages/market/stock-hq-dxpage/components/detail-page/SpanItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_56_1()
var oLN=_mz(z,'label',['catchtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var fMN=_v()
_(oLN,fMN)
if(_oz(z,3,e,s,gg)){fMN.wxVkey=1
}
fMN.wxXCkey=1
_(r,oLN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/SpanItem.wxml'] = [$gwx7_XC_56, './pages/market/stock-hq-dxpage/components/detail-page/SpanItem.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/SpanItem.wxml'] = $gwx7_XC_56( './pages/market/stock-hq-dxpage/components/detail-page/SpanItem.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/detail-page/SpanItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/detail-page/SpanItem.js";define("pages/market/stock-hq-dxpage/components/detail-page/SpanItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/detail-page/SpanItem"],{"1f18":function(e,t,i){i.r(t);var o=i("57fb"),n=i("5ecd"),a={name:"SpanItem",inject:{hqBridge:{},isZxgMiniApp:{default:!1}},props:{item:{type:Object,required:!1,default:function(){}},direction:{type:String,required:!1},valueClass:{type:String,required:!1},type:{type:String,default:""}},data:function(){return{env:this.hqBridge.ENV}},computed:{leftwidth:function(){return this.item.space}},methods:{showTip:function(e){this.$emit("showTeachPop")},transText:function(e){return/^--.*%$/.test(e)?e.slice(0,-1):e},clickAction:function(){var e=this.item||{},t=e.isclick,i=e.code,a=e.value;if(t){if(!i)return;var r=i.slice(0,2);("sh"===r||"sz"===r)&&this.hqBridge.report("hq.xingurili.hs_detail_goto_zhenggu");var s=o.g.splitSymbol(i),c=s.market,p=s.scode;if(this.isZxgMiniApp)return void Object(n.d)(c,p);if("oem"===this.hqBridge.ENV&&this.hqBridge.routeTo({path:"/detail",query:{market:c,scode:p}}),"mini"===this.hqBridge.ENV&&this.hqBridge.routeTo({path:"/detail",query:{type:c,scode:p}}),"wzq"===this.hqBridge.ENV){var u=o.g.splitSymbol(i),d=u.market,h=u.scode;this.hqBridge.routeTo({path:"/hq/stock/".concat(d,"/").concat(h)})}if("app"===this.hqBridge.ENV){var g="qqstock://StockDetail?info=".concat(encodeURIComponent(JSON.stringify({code:i,name:a})));this.hqBridge.routeTo({url:g})}if("mp"===this.hqBridge.ENV){if(!c||!p)return;this.hqBridge.routeTo({path:"/pages/quote/quote",query:{market:c,scode:p}})}}}}},r=(i("8067"),i("2877")),s=Object(r.a)(a,(function(){var e=this,t=(e.$createElement,e._self._c,e.item.isShowTip?i("fc25"):null),o=e.transText(e.item.value);e._isMounted||(e.e0=function(t){return t.stopPropagation(),e.showTip(e.item.tipType)},e.e1=function(t){return t.stopPropagation(),e.clickAction(t)}),e.$mp.data=Object.assign({},{$root:{m0:t,m1:o}})}),[],!1,null,"b9d7fab6",null);t.default=s.exports},5826:function(e,t,i){},8067:function(e,t,i){var o=i("5826");i.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/detail-page/SpanItem-create-component",{"/pages/market/stock-hq-dxpage/components/detail-page/SpanItem-create-component":function(e,t,i){i("543d").createComponent(i("1f18"))}},[["/pages/market/stock-hq-dxpage/components/detail-page/SpanItem-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/detail-page/SpanItem.js'});require("pages/market/stock-hq-dxpage/components/detail-page/SpanItem.js");