$gwx_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_27 || [];
function gz$gwx_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_27=true;
var x=['./@y/dt/src/dc/fans/components/old-hidden-qrcode/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_27_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y/dt/src/dc/fans/components/old-hidden-qrcode/index.wxml'] = [$gwx_XC_27, './@y/dt/src/dc/fans/components/old-hidden-qrcode/index.wxml'];else __wxAppCode__['@y/dt/src/dc/fans/components/old-hidden-qrcode/index.wxml'] = $gwx_XC_27( './@y/dt/src/dc/fans/components/old-hidden-qrcode/index.wxml' );
	;__wxRoute = "@y/dt/src/dc/fans/components/old-hidden-qrcode/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y/dt/src/dc/fans/components/old-hidden-qrcode/index.js";define("@y/dt/src/dc/fans/components/old-hidden-qrcode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("5Tql",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"5Tql":function(e,t,i){i.r(t);var s=i("9ZMt"),n=i("2wjL"),a=i("EqB2"),o=i("TOEM"),c=i("HbRL"),r=i("vGYG"),h=i("MLLI"),u=i("mztD"),d=i("QlcU"),g={mixins:[Object(a.a)({optDesc:o.a})],props:{kdtId:Number,shopInfo:Object,businessId:String,sessionFrom:String},data:()=>({canIUse:s.default.$native.canIUse("official-account"),msgImg:"",messagePath:"",isJumpH5:!1,publicNumberPath:"",scene:""}),mounted(){var{kdtId:e}=this,{scene:t}=s.default.$native.getLaunchOptionsSync();this.scene=t,this.canIUse=[1011,1047,1089,1038].some(e=>e===+t),this.getPublicLink(),this.msgImg=this.getMsgConfig().img,this.messagePath=this.getMessagePath(e),this.isJumpH5=this.jumpH5(),this.opt.logo=Object(u.a)(this.opt.logo,"!260x0.jpg")},methods:{jumpH5(){return this.checkWxVersion()&&this.opt.scene!==d.g.WecomGroup},checkWxVersion(){if(h.b){var{version:e}=Object(h.b)();return-1!==Object(c.a)(e,"8.0.8")}return!1},handleClick(){this.$emit("jumpToLink",this.opt)},handleContact(e){var{detail:t}=e;this.$emit("handleFansClick"),t.path&&s.default.navigate({url:n.a.add(t.path,t.query)})},handleOfficialAccountLoadError(){this.canIUse=!1},getMessagePath(e){var t=this.getMsgConfig(this.opt),i={yz_live_code_link:this.getH5Link(e),yz_live_code_image:encodeURIComponent(d.b),yz_live_code_desc:t.desc,yz_live_code_title:t.title};return n.a.add(d.a,i)},getH5Link(e){var{subType:t}=this.opt,i="";return i="1"===t?this.getLiveCodeLink(e):this.getOfficialLink(e),encodeURIComponent(i)},getLiveCodeLink(e){var{qrcode:t,scene:i}=this.opt;return"https://h5.youzan.com/v3/message/live-qrcode/"+(d.h[i]||"member")+"?kdtId="+e+"&activitiesId="+t+"&source=zhangfen"},getOfficialLink:e=>"https://h5.youzan.com/wscshop/officialAccountQrcode?kdtId="+e+"&source=zhangfen",getMsgConfig(){var{subType:e,scene:t}=this.opt,i="member";return"2"===e?i="official":t===d.g.WeiXinGroup?i="group":t===d.g.WecomGroup&&(i=d.g.WecomGroup),{title:encodeURIComponent(d.f[i]),desc:encodeURIComponent(d.d[i]+"，获取更多优惠信息及服务"),img:d.e[i]}},getPublicLink(){Object(r.a)().then(e=>{if(e){var{wx_attention_article:t}=e,i=t&&JSON.parse(t),{url:s}=i||{};this.publicNumberPath=s}})},handleJumpPublic(){if(this.publicNumberPath){this.$emit("handleFansClick");var e=Date.parse(new Date),t=this.publicNumberPath+"?t="+e;s.default.navigate({url:"/pages/common/webview-page/index?src="+encodeURIComponent(t)})}}},ud:!0};t.default=s.default.component(g)}}));
},{isPage:false,isComponent:true,currentFile:'@y/dt/src/dc/fans/components/old-hidden-qrcode/index.js'});require("@y/dt/src/dc/fans/components/old-hidden-qrcode/index.js");