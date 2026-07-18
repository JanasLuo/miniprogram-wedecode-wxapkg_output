$gwx58_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_85 || [];
function gz$gwx58_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'selector']])
Z([[7],[3,'accountLogin']])
Z([3,'handleCloseAccountLogin'])
Z([3,'loginFail'])
Z([3,'loginSuccess'])
Z([[7],[3,'forbidClose']])
Z([[7],[3,'isFromAuthComponent']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_85=true;
var x=['./packages/async-main/components/account/wx-login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_85_1()
var oNS=_n('b')
_rz(z,oNS,'id',0,e,s,gg)
_(r,oNS)
var xMS=_v()
_(r,xMS)
if(_oz(z,1,e,s,gg)){xMS.wxVkey=1
var fOS=_mz(z,'a',['bind:closeAccountLogin',2,'bind:loginFail',1,'bind:loginSuccess',2,'forbidClose',3,'isFromAuthComponent',4,'show',5],[],e,s,gg)
_(xMS,fOS)
}
xMS.wxXCkey=1
xMS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/account/wx-login/index.wxml'] = [$gwx58_XC_85, './packages/async-main/components/account/wx-login/index.wxml'];else __wxAppCode__['packages/async-main/components/account/wx-login/index.wxml'] = $gwx58_XC_85( './packages/async-main/components/account/wx-login/index.wxml' );
	;__wxRoute = "packages/async-main/components/account/wx-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/account/wx-login/index.js";define("packages/async-main/components/account/wx-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+bgE",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"+bgE":function(t,e,n){n.r(e);var o=n("PjiT"),a=n("uQM2");Component({properties:{selector:{type:String,value:o.a.DEFAULT_DIALOG_ID},forbidClose:{type:Boolean,value:!0}},data:{accountLogin:!1,isFromAuthComponent:!1},lifetimes:{attached(){},detached(){}},methods:a.a})},EFhr:function(t,e,n){n.d(e,"a",function(){return s});var o=n("Fcif"),a=n("jA1y"),r=n("a/Yq");function s(t,e){return function(t,e){void 0===t&&(t={});var n=Object(r.a)(e);return Object(a.c)(Object(o.a)({config:{skipShopInfo:!0},method:"POST",header:Object(o.a)({"content-type":"application/x-www-form-urlencoded"},n.header),origin:"uic",data:{}},t))}({origin:"uic",pathname:"/passport/login/wx.json",path:"/passport/login/wx.json",data:t},e)}},NERQ:function(t,e,n){var o=[],a={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},r=Object.assign({},a);var s=t=>(t=Object.assign(Object.assign({},r),t),new Promise((e,n)=>{var a,r=(("function"==typeof t.context?t.context():t.context)||(a=getCurrentPages())[a.length-1]).selectComponent(t.selector);delete t.context,delete t.selector,r&&(r.setData(Object.assign({callback:(t,o)=>{"confirm"===t?e(o):n(o)}},t)),wx.nextTick(()=>{r.setData({show:!0})}),o.push(r))}));s.alert=t=>s(t),s.confirm=t=>s(Object.assign({showCancelButton:!0},t)),s.close=()=>{o.forEach(t=>{t.close()}),o=[]},s.stopLoading=()=>{o.forEach(t=>{t.stopLoading()})},s.currentOptions=r,s.defaultOptions=a,s.setDefaultOptions=t=>{r=Object.assign(Object.assign({},r),t),s.currentOptions=r},s.resetDefaultOptions=()=>{r=Object.assign({},a),s.currentOptions=r},s.resetDefaultOptions(),e.a=s},RfiI:function(t,e,n){n.d(e,"a",function(){return a});var o=n("f9/1"),a=()=>{var t="",{query:e}=Object(o.getCurrentPageOption)();e&&e.from_params&&(t=e.from_params);var n=getApp();if(!t){var a,r=n.logger.getLogParams();t=r&&(null==r||null==(a=r.context)?void 0:a.from_params)||""}return t||(t=n.globalData&&n.globalData.from_params||""),t}},"a/Yq":function(t,e,n){n.d(e,"a",function(){return o});var o=t=>{var e,n,o;if(!t)return{};var a=null!=(e=null==(n=t.data)?void 0:n.isFromAuthComponent)?e:null==(o=t.properties)?void 0:o.isFromAuthComponent;return{header:{ppt:JSON.stringify({cmp:a?"native":""})}}}}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/account/wx-login/index.js'});require("packages/async-main/components/account/wx-login/index.js");