$gwx11_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_14 || [];
function gz$gwx11_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'hintMsg']],[[7],[3,'closeTips']]])
Z([3,'jump'])
Z([3,'tips-content'])
Z([a,[3,'border-radius: '],[[7],[3,'borderRadius']],[3,'rpx; background-color: '],[[7],[3,'backgroundColor']]])
Z([[7],[3,'iconUrl']])
Z([[7],[3,'showCloseIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_14=true;
var x=['./gnc/components/general-tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_14_1()
var tCD=_v()
_(r,tCD)
if(_oz(z,0,e,s,gg)){tCD.wxVkey=1
var eDD=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var bED=_v()
_(eDD,bED)
if(_oz(z,4,e,s,gg)){bED.wxVkey=1
}
var oFD=_v()
_(eDD,oFD)
if(_oz(z,5,e,s,gg)){oFD.wxVkey=1
}
bED.wxXCkey=1
oFD.wxXCkey=1
_(tCD,eDD)
}
tCD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/general-tip/index.wxml'] = [$gwx11_XC_14, './gnc/components/general-tip/index.wxml'];else __wxAppCode__['gnc/components/general-tip/index.wxml'] = $gwx11_XC_14( './gnc/components/general-tip/index.wxml' );
	;__wxRoute = "gnc/components/general-tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/general-tip/index.js";define("gnc/components/general-tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({properties:{showCloseIcon:{type:Boolean,value:!1},marginBottom:{type:String},padding:{type:String,value:""},borderRadius:{type:String,value:""},horizontal:{type:String,value:"center"},options:{type:Object,value:null,observer:function(t){t&&this.fetchGeneralTips(t)}}},data:{closeTips:!0,title:"",hintMsg:"",iconUrl:"",backgroundColor:"",textColor:"",jumpUrl:""},methods:{getUrlMap:function(){return{"dp-beta":"https://m.51ping.com","dp-prod":"https://m.dianping.com","mt-beta":"https://test.i.meituan.com","mt-prod":"https://i.meituan.com"}},getUrl:function(t,e){var n="".concat(e,"-").concat(t),r=this.getUrlMap();return"".concat(r[n],"/dzgm/notice.json")},getQueryData:function(){var t=this.properties.options,e=t.channel,n=t.dealId,r=t.shopid;return{channel:e,sceneid:2,productid:n,bizid:r||"",shopid:r||"",shopuuid:t.shopuuid||"",lat:t.lat||"",lng:t.lng||""}},parseContent:function(t){var e="";if(!t)return e;try{var n=JSON.parse(t);e=n[0]&&n[0].text}catch(t){console.error("parse content error",t)}return e},fetchGeneralTips:function(){var e=this.getQueryData(),n=this.properties.options,r=n.swimlane,o=n.env,i=n.channel,a=this.getUrl(o,i),s=this;t.request({url:a,data:e,header:{swimlane:r},success:function(t){var e=t.data;if(e.code&&200===e.code){var n=(e.result?e.result[0]:{})||{};s.setData({hintMsg:s.parseContent(n.content)||"",title:n.title||"",iconUrl:n.icon||"",backgroundColor:n.bgColor||"",textColor:n.textColor||"",jumpUrl:n.redirectUrl})}},fail:function(t){console.error("获取小黄条信息失败:",t)}})},closeTipsToggle:function(){this.setData({closeTips:!1})},getJumpurl:function(t,e){return t=encodeURIComponent(t),"dp"===e?"/pages/webview/webview?url=".concat(t):"/index/pages/h5/h5?weburl=".concat(t)},jump:function(){if(this.data.jumpUrl){var e=this.getJumpurl(this.data.jumpUrl,this.properties.options.channel);t.navigateTo({url:e})}}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/general-tip/index.js'});require("gnc/components/general-tip/index.js");