$gwx58_XC_95=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_95 || [];
function gz$gwx58_XC_95_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_95_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_95_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_95_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'WX_KF']]])
Z([3,'onWeixinKfTap'])
Z([a,[3,'contact-class '],[[2,'?:'],[[7],[3,'opacityFull']],[1,'opacity-full'],[1,'']]])
Z([[7],[3,'hoverClass']])
Z([[7],[3,'size']])
Z([[7],[3,'contactStyle']])
Z([[7],[3,'type']])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'WX_IM']]])
Z([[7],[3,'appParamter']])
Z([3,'onContact'])
Z([3,'onError'])
Z([3,'onLauchapp'])
Z([3,'onOpensetting'])
Z([3,'onWXIMTap'])
Z([[7],[3,'businessId']])
Z([a,z[2][1],z[2][2]])
Z([[2,'||'],[[7],[3,'disabled']],[[2,'!'],[[7],[3,'sessionFrom']]]])
Z([[7],[3,'formType']])
Z(z[3])
Z([[7],[3,'hoverStartTime']])
Z([[7],[3,'hoverStayTime']])
Z([[7],[3,'hoverStopPropagation']])
Z([[7],[3,'lang']])
Z([[7],[3,'loading']])
Z([[7],[3,'openType']])
Z([[7],[3,'plain']])
Z([[7],[3,'sendMessageImg']])
Z([[7],[3,'sendMessagePath']])
Z([[7],[3,'sendMessageTitle']])
Z([[7],[3,'sessionFrom']])
Z([[7],[3,'showMessageCard']])
Z(z[4])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'YZ_IM']]])
Z([3,'onYZIMTap'])
Z([a,z[2][1],z[2][2]])
Z(z[3])
Z(z[5])
Z([[2,'==='],[[7],[3,'mode']],[[7],[3,'NO_IM']]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_95_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_95_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_95=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_95=true;
var x=['./packages/async-main/components/message/contact/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_95_1()
var oZT=_v()
_(r,oZT)
if(_oz(z,0,e,s,gg)){oZT.wxVkey=1
var a2T=_mz(z,'button',['bind:tap',1,'class',1,'hoverClass',2,'size',3,'style',4,'type',5],[],e,s,gg)
var t3T=_n('slot')
_(a2T,t3T)
_(oZT,a2T)
}
var l1T=_v()
_(r,l1T)
if(_oz(z,7,e,s,gg)){l1T.wxVkey=1
var e4T=_mz(z,'button',['appParamter',8,'bind:contact',1,'bind:error',2,'bind:lauchapp',3,'bind:opensetting',4,'bind:tap',5,'businessId',6,'class',7,'disabled',8,'formType',9,'hoverClass',10,'hoverStartTime',11,'hoverStayTime',12,'hoverStopPropagation',13,'lang',14,'loading',15,'openType',16,'plain',17,'sendMessageImg',18,'sendMessagePath',19,'sendMessageTitle',20,'sessionFrom',21,'showMessageCard',22,'size',23,'style',24,'type',25],[],e,s,gg)
var b5T=_n('slot')
_(e4T,b5T)
_(l1T,e4T)
}
else if(_oz(z,34,e,s,gg)){l1T.wxVkey=2
var o6T=_mz(z,'button',['bind:tap',35,'class',1,'hoverClass',2,'style',3],[],e,s,gg)
var x7T=_n('slot')
_(o6T,x7T)
_(l1T,o6T)
}
else if(_oz(z,39,e,s,gg)){l1T.wxVkey=3
var o8T=_n('slot')
_(l1T,o8T)
}
oZT.wxXCkey=1
l1T.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_95";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_95();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/message/contact/index.wxml'] = [$gwx58_XC_95, './packages/async-main/components/message/contact/index.wxml'];else __wxAppCode__['packages/async-main/components/message/contact/index.wxml'] = $gwx58_XC_95( './packages/async-main/components/message/contact/index.wxml' );
	;__wxRoute = "packages/async-main/components/message/contact/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/message/contact/index.js";define("packages/async-main/components/message/contact/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("GHVL",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{GHVL:function(e,t,n){n.r(t),n.d(t,"AUTO_IM",function(){return d}),n.d(t,"YZ_IM",function(){return l}),n.d(t,"WX_IM",function(){return p}),n.d(t,"WX_KF",function(){return g}),n.d(t,"NO_IM",function(){return m}),n.d(t,"MMP_CHANNEL",function(){return u});var a=n("eijD"),r=n("2wjL"),o=n("2ktG"),s=n("NERQ"),i=n("rqVN"),c=n("1bvV"),d="AUTO_IM",l="YZ_IM",p="WX_IM",g="WX_KF",m="NO_IM",u={WEBVIEW:"webview",ORIGINAL:"original"},f=Object(o.a)(),h=getApp();Object(i.b)({properties:{imConcatWay:{type:String,value:d},opacityFull:{type:Boolean,value:!1},contactStyle:{type:String,value:""},size:String,type:String,plain:Boolean,disabled:Boolean,loading:Boolean,formType:String,openType:String,hoverClass:String,hoverStopPropagation:Boolean,hoverStartTime:Number,hoverStayTime:Number,lang:String,sessionFrom:String,sendMessageTitle:String,sendMessagePath:String,sendMessageImg:String,appParamter:String,showMessageCard:String,businessId:String,wxKfConfig:Object},externalClasses:["contact-class"],data:{kfLink:"",corpId:"",mode:m,WX_IM:p,YZ_IM:l,WX_KF:g,NO_IM:m},created(){this.init()},ready(){setTimeout(()=>{this.data.mode===m&&(h.logger.appError({message:"多客服触发降级",detail:this.getLogBaseParams()}),this.setYZData({mode:p}))},1e4)},methods:{init(){var e=this;return Object(a.a)(function*(){var{kfLink:t,corpId:n}=e.data.wxKfConfig||{};if(t&&n)e.setYZData({kfLink:t,corpId:n,mode:g});else try{var a=yield f.getAsync("IM_ENTRY_CONFIG");if(!a)throw new Error("cache expired");var{mode:r,kfLink:o,corpId:s}=a.value||{};if(o&&s)return void e.setYZData({kfLink:o,corpId:s,mode:g});if(![p,l].includes(r))throw new Error("cache no contact mode");e.setYZData({mode:r})}catch(t){return e.fetchEntryConfig()}})()},fetchEntryConfig(){var e=this;return Object(a.a)(function*(){try{var t=wx.canIUse("openCustomerServiceChat"),[n={mmpChannelType:u.ORIGINAL},a]=yield Promise.all([Object(c.a)().catch(()=>({mmpChannelType:u.ORIGINAL})),t?Object(c.b)().catch(()=>!1):Promise.resolve(!1)]),r=n.mmpChannelType===u.WEBVIEW?l:p;if(a&&a.corpId&&a.kfLink)return e.setYZData({kfLink:a.kfLink,corpId:a.corpId,mode:g}),void f.setAsync("IM_ENTRY_CONFIG",{mode:g,kfLink:a.kfLink,corpId:a.corpId},{expire:5/1440});f.setAsync("IM_ENTRY_CONFIG",{mode:r,kfLink:"",corpId:""},{expire:5/1440}),e.setYZData({mode:r,kfLink:"",corpId:""})}catch(t){e.setYZData({mode:p})}})()},onContact(e){if(e){var{detail:t={}}=e;this.triggerEvent("contact",{}),t.path&&wx.navigateTo({url:r.a.add(t.path,t.query)})}},onError(e){e&&this.triggerEvent("error",e.detail)},onOpensetting(e){e&&this.triggerEvent("opensetting",e.detail)},onLaunchapp(e){e&&this.triggerEvent("launchapp",e.detail)},onIMTap(e){e&&this.triggerEvent("tap",e.detail),h.logger.skynetLog({message:"点击客服会话按钮",detail:this.getLogBaseParams()}),this.data.sessionFrom||h.logger.appError({message:"sessionFrom数据异常",detail:this.getLogBaseParams()})},onWXIMTap(e){this.onIMTap(e)},onYZIMTap(e){this.onIMTap(e),wx.navigateTo({url:r.a.add("/packages/message/contact/index",{sessionFrom:encodeURIComponent(this.data.sessionFrom)})})},onWeixinKfTap(e){this.onIMTap(e);var{kfLink:t,corpId:n}=this.data;wx.openCustomerServiceChat({extInfo:{url:t},corpId:n,fail:e=>{var{errCode:t,errMsg:n}=e||{};Object(c.c)({mmpErrInfo:JSON.stringify({errCode:t,errMsg:n})}),s.a.alert({message:"网络错误，请重试"})}})},getLogBaseParams(){return{mode:this.data.mode,openType:this.data.openType,formType:this.data.formType,sessionFrom:this.data.sessionFrom,extInfo:{url:this.data.kfLink},corpId:this.data.corpId}}}})},NERQ:function(e,t,n){var a=[],r={show:!1,title:"",width:null,theme:"default",message:"",zIndex:100,overlay:!0,selector:"#van-dialog",className:"",asyncClose:!1,beforeClose:null,transition:"scale",customStyle:"",messageAlign:"",overlayStyle:"",confirmButtonText:"确认",cancelButtonText:"取消",showConfirmButton:!0,showCancelButton:!1,closeOnClickOverlay:!1,confirmButtonOpenType:""},o=Object.assign({},r);var s=e=>(e=Object.assign(Object.assign({},o),e),new Promise((t,n)=>{var r,o=(("function"==typeof e.context?e.context():e.context)||(r=getCurrentPages())[r.length-1]).selectComponent(e.selector);delete e.context,delete e.selector,o&&(o.setData(Object.assign({callback:(e,a)=>{"confirm"===e?t(a):n(a)}},e)),wx.nextTick(()=>{o.setData({show:!0})}),a.push(o))}));s.alert=e=>s(e),s.confirm=e=>s(Object.assign({showCancelButton:!0},e)),s.close=()=>{a.forEach(e=>{e.close()}),a=[]},s.stopLoading=()=>{a.forEach(e=>{e.stopLoading()})},s.currentOptions=o,s.defaultOptions=r,s.setDefaultOptions=e=>{o=Object.assign(Object.assign({},o),e),s.currentOptions=o},s.resetDefaultOptions=()=>{o=Object.assign({},r),s.currentOptions=o},s.resetDefaultOptions(),t.a=s}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/message/contact/index.js'});require("packages/async-main/components/message/contact/index.js");