$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z([3,'不同意'])
Z([3,'data-v-5185e5ce'])
Z([3,'同意并继续'])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'onConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'onCancel']]]]]]]]])
Z([1,true])
Z(z[7])
Z([3,'欢迎使用'])
Z([[7],[3,'value']])
Z([3,'1407b1a1-1'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/PortfolioSyncModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var aZ=_mz(z,'layer-modal',['bind:__l',0,'bind:cancel',1,'bind:confirm',1,'cancelButtonText',2,'class',3,'confirmButtonText',4,'data-event-opts',5,'hasBottomBar',6,'isAgreePrivacyAuthorization',7,'title',8,'visible',9,'vueId',10,'vueSlots',11],[],e,s,gg)
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/PortfolioSyncModal.wxml'] = [$gwx_XC_3, './components/PortfolioSyncModal.wxml'];else __wxAppCode__['components/PortfolioSyncModal.wxml'] = $gwx_XC_3( './components/PortfolioSyncModal.wxml' );
	;__wxRoute = "components/PortfolioSyncModal";__wxRouteBegin = true;__wxAppCurrentFile__="components/PortfolioSyncModal.js";define("components/PortfolioSyncModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/PortfolioSyncModal"],{"1ead":function(n,o,t){var e=t("aca2");t.n(e).a},5116:function(n,o,t){t.r(o);var e=t("a34a"),c=t.n(e),a=t("59c0");function r(n,o,t,e,c,a,r){try{var i=n[a](r),s=i.value}catch(n){return void t(n)}i.done?o(s):Promise.resolve(s).then(e,c)}var i={components:{LayerModal:function(){t.e("components/LayerModal/index").then(function(){return resolve(t("037d"))}.bind(null,t)).catch(t.oe)}},props:{value:{type:Boolean,default:!1}},data:function(){return{initDesc:"由于您使用过腾讯微证券网页版，为方便您同步查看网页版添加的自选，腾讯微证券申请获取您的自选授权信息，同意收集您的自选数据，用于在微证券小程序版同步展示。如您不同意授权，则微证券小程序将不会同步展示您在小程序中的自选数据。"}},methods:{signChooseSync:function(n){a.a.setSyncStatus({status:n,reauth:1})},onConfirm:function(){var n,o=this;return(n=c.a.mark((function n(){return c.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:o.$emit("input",!1),o.signChooseSync("1");case 2:case"end":return n.stop()}}),n)})),function(){var o=this,t=arguments;return new Promise((function(e,c){var a=n.apply(o,t);function i(n){r(a,e,c,i,s,"next",n)}function s(n){r(a,e,c,i,s,"throw",n)}i(void 0)}))})()},onCancel:function(){this.$emit("input",!1),this.signChooseSync("0")}}},s=(t("1ead"),t("2877")),u=Object(s.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"5185e5ce",null);o.default=u.exports},aca2:function(n,o,t){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/PortfolioSyncModal-create-component",{"components/PortfolioSyncModal-create-component":function(n,o,t){t("543d").createComponent(t("5116"))}},[["components/PortfolioSyncModal-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/PortfolioSyncModal.js'});require("components/PortfolioSyncModal.js");