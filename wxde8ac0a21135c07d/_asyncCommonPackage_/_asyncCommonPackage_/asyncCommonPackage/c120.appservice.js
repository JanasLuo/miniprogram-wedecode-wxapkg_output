$gwx42_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_57 || [];
function gz$gwx42_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lxMc'])
Z([a,[3,'lx_mv customer-style '],[[2,'?:'],[[7],[3,'blockStyle']],[1,'block'],[1,'']]])
Z([[7],[3,'inlineStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_57=true;
var x=['./asyncCommonPackage/c120.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_57_1()
var cV1=_mz(z,'view',['catchtap',0,'class',1,'style',1],[],e,s,gg)
var hW1=_n('slot')
_(cV1,hW1)
_(r,cV1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['asyncCommonPackage/c120.wxml'] = [$gwx42_XC_57, './asyncCommonPackage/c120.wxml'];else __wxAppCode__['asyncCommonPackage/c120.wxml'] = $gwx42_XC_57( './asyncCommonPackage/c120.wxml' );
	;__wxRoute = "asyncCommonPackage/c120";__wxRouteBegin = true;__wxAppCurrentFile__="asyncCommonPackage/c120.js";define("asyncCommonPackage/c120.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./1838.js"),r=require("./24f9.js"),o=e().yx_req("./2ed2.js"),s=i(e().yx_req("./012c.js")),n=e().yx_req("./0d07.js"),a=(e().yx_req("./b8a1.js")(t),e());(0,r.defineComponent)({propTypes:null,properties:{needComposed:{type:Boolean,value:!1},newAdd:{type:Boolean,value:!1},blockStyle:{type:Boolean,value:!1},lxMvAuto:{type:Boolean,value:!1},inlineStyle:{type:String,value:""},relativeToViewportOptions:Object,lxIndex:{type:Number,value:-1},subIndex:{type:Number,value:-1},lxId:{type:String,value:""},lxMv:{type:String,value:"",observer:function(e,t){var i=this;t&&""===e&&(this.isNeedReport=!1),""!==e&&(this.lxMvFlag.has(e)||(this.isNeedReport=!1,setTimeout((function(){i.lxMvFlag.set(e,1),i.lxMv()}),10)))}},handleReportId:{type:String,observer:function(e){e&&this.handleReportIdCache&&(this.isNeedReport=!0,this.createViewObserver()),this.handleReportIdCache=e}},extendsParams:{type:Object,value:{}}},behaviors:[(0,s.default)("lx")],externalClasses:["customer-style"],created:function(){this.lxMvFlag=new Map},attached:function(){this.isNeedReport=!0,this._lx=null,this.triggerEvent("onBindCurrentPage",{fn:this.callback()},{bubbles:!0,composed:!0})},ready:function(){this.createViewObserver()},methods:{reset:function(){return!!this.isNeedReport||(this.isNeedReport=!0,!1)},reuse:function(e){void 0!==e&&(this.isNeedReport=e)},callback:function(){var e=this;return function(t){e.page=t}},createViewObserver:function(){var e=this;try{this.observer&&this.observer.disconnect(),this.observer=this.createIntersectionObserver(),this.data.relativeToViewportOptions&&Object.keys(this.data.relativeToViewportOptions||{}).length?this.observer.relativeToViewport(this.data.relativeToViewportOptions).observe(".lx_mv",(function(t){t.intersectionRatio>0&&e.isNeedReport&&e.lxMv()})):this.observer.relativeToViewport().observe(".lx_mv",(function(t){t.intersectionRatio>0&&e.isNeedReport&&e.lxMv()}))}catch(e){o.log.error("createViewObserver function Error!!!",e)}},lxMc:function(){this.lxReport("mc"),this.data.needComposed&&this.triggerEvent("tap",{},{bubbles:!0,composed:!0})},lxMv:function(){this.lxReport("mv")},lxReport:function(e){try{var t,i,r,s,l,d=(this.page||{})._lx,p=void 0===d?"":d;if(this.page&&this.page.$rootComp&&(p=null==(i=(null==(r=this.page)||null==(s=r.$rootComp)||null==(l=s.$$context)?void 0:l.__get__("this"))||{})?void 0:i._lx),!p||!Object.keys((null==(t=p)?void 0:t.data)||{}).length)return;var v=p&&p.getLxData(this.getLxId(),e,this.data.lxIndex,this.data.subIndex,this.data.extendsParams)||{},h=v.cid,u=void 0===h?"":h,c=v.lab,x=void 0===c?{}:c,b=v.event,g=void 0===b?{}:b;g[e]&&(a.$lxLog[e](g[e],(0,n.filterLab)(e,x,this.data.newAdd),{cid:u}),this.data.lxMvAuto||(this.isNeedReport=!1))}catch(e){o.log.error("lxReport function Error!!!",e)}},getLxId:function(){return this.data.lxId||""||(o.log.error("getLxId Empty"),"")}}});
},{isPage:false,isComponent:true,currentFile:'asyncCommonPackage/c120.js'});require("asyncCommonPackage/c120.js");