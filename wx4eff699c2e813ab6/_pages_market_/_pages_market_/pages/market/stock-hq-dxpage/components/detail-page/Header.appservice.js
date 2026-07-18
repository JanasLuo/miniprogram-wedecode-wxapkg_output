$gwx7_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_49 || [];
function gz$gwx7_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'purchase-detail-header']],[1,'_div']],[1,'data-v-fe535c90']],[[2,'?:'],[[7],[3,'isMp']],[1,'purchase-detail-header-mp'],[1,'']]]])
Z([3,'__l'])
Z([3,'data-v-fe535c90'])
Z([[7],[3,'info']])
Z([[7],[3,'type']])
Z([3,'7a780060-1'])
Z([[2,'!'],[[7],[3,'isMp']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_49=true;
var x=['./pages/market/stock-hq-dxpage/components/detail-page/Header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_49_1()
var lAK=_n('view')
_rz(z,lAK,'class',0,e,s,gg)
var tCK=_mz(z,'head-stock',['bind:__l',1,'class',1,'info',2,'type',3,'vueId',4],[],e,s,gg)
_(lAK,tCK)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,6,e,s,gg)){aBK.wxVkey=1
}
aBK.wxXCkey=1
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/Header.wxml'] = [$gwx7_XC_49, './pages/market/stock-hq-dxpage/components/detail-page/Header.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/detail-page/Header.wxml'] = $gwx7_XC_49( './pages/market/stock-hq-dxpage/components/detail-page/Header.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/detail-page/Header";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/detail-page/Header.js";define("pages/market/stock-hq-dxpage/components/detail-page/Header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/detail-page/Header"],{"458a":function(e,t,a){a.r(t);var n={inject:["hqBridge"],components:{HeadStock:function(){a.e("/pages/market/stock-hq-dxpage/components/detail-page/HeadStock").then(function(){return resolve(a("4526"))}.bind(null,a)).catch(a.oe)}},props:{info:{type:Object,default:null},type:{type:String,default:null}},data:function(){return{env:this.hqBridge.ENV}},computed:{curProgress:function(){var e=this.compareDate(this.info.zqgbrq),t=this.compareDate(this.info.ssrq),a=this.compareDate(this.info.sgrq);return t?3:e?2:a?1:0},isMp:function(){return"mp"===this.hqBridge.ENV}},methods:{compareDate:function(e){if("--"===e||void 0===e||""===e)return!1;var t=e.split("-");if(3!==t.length)return!1;var a=new Date,n="".concat(String(t[0]),"-").concat(String(t[1]).padStart(2,"0"),"-").concat(String(t[2]).padStart(2,"0")),o="".concat(String(a.getFullYear()),"-").concat(String(a.getMonth()+1).padStart(2,"0"),"-").concat(String(a.getDate()).padStart(2,"0"));return Date.parse(o)>=Date.parse(n)},isPass:function(e){return this.curProgress>e?"pass-".concat(this.env):"unpass-".concat(this.env)}}},o=(a("625e"),a("2877")),s=Object(o.a)(n,(function(){var e=this,t=(e.$createElement,e._self._c,e.isPass(0)),a=e.isPass(1),n=e.isPass(1),o=e.isPass(2),s=e.isPass(2);e.$mp.data=Object.assign({},{$root:{m0:t,m1:a,m2:n,m3:o,m4:s}})}),[],!1,null,"fe535c90",null);t.default=s.exports},"625e":function(e,t,a){var n=a("b952");a.n(n).a},b952:function(e,t,a){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/detail-page/Header-create-component",{"/pages/market/stock-hq-dxpage/components/detail-page/Header-create-component":function(e,t,a){a("543d").createComponent(a("458a"))}},[["/pages/market/stock-hq-dxpage/components/detail-page/Header-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/detail-page/Header.js'});require("pages/market/stock-hq-dxpage/components/detail-page/Header.js");