$gwx1_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_24 || [];
function gz$gwx1_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pickUpInfoFetched']])
Z([[7],[3,'isDrawerOpen']])
Z([3,'closeDrawer'])
Z([[7],[3,'editType']])
Z([[7],[3,'itemId']])
Z(z[1])
Z([[7],[3,'pickUpInfo']])
Z([[7],[3,'sessionId']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_24=true;
var x=['./sub-package-im/pages/chat-room/components/pickup-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_24_1()
var o4H=_v()
_(r,o4H)
if(_oz(z,0,e,s,gg)){o4H.wxVkey=1
var x5H=_v()
_(o4H,x5H)
if(_oz(z,1,e,s,gg)){x5H.wxVkey=1
var o6H=_mz(z,'pickup-info-drawer',['bind:closeDrawer',2,'editType',1,'itemId',2,'openDrawer',3,'pickUpInfo',4,'sessionId',5,'title',6],[],e,s,gg)
_(x5H,o6H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
}
else{o4H.wxVkey=2
}
o4H.wxXCkey=1
o4H.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/chat-room/components/pickup-tips/index.wxml'] = [$gwx1_XC_24, './sub-package-im/pages/chat-room/components/pickup-tips/index.wxml'];else __wxAppCode__['sub-package-im/pages/chat-room/components/pickup-tips/index.wxml'] = $gwx1_XC_24( './sub-package-im/pages/chat-room/components/pickup-tips/index.wxml' );
	;__wxRoute = "sub-package-im/pages/chat-room/components/pickup-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/pages/chat-room/components/pickup-tips/index.js";define("sub-package-im/pages/chat-room/components/pickup-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[150],{JMpn:function(t,e,i){var a=i("3+UJ"),n=(0,a.Zb)("pickup-tips").printError,s={add:"添加自提信息",edit:"编辑自提信息",view:"自提信息"};Component({properties:{seller:{type:Boolean,value:!1},itemId:{type:String,value:""},sessionId:{type:Number,value:0}},data:{isDrawerOpen:!1,needFillin:!1,pickUpInfo:{},title:"",editType:"",pickUpInfoFetched:!1},lifetimes:{attached:function(){},ready:function(){this.fetchPickUpInfo(this.data.itemId,this.data.sessionId)}},methods:{closeDrawer:function(){this.setData({isDrawerOpen:!1}),this.fetchPickUpInfo(this.data.itemId,this.data.sessionId)},handleDrawer:function(){this.triggerEvent("closeKeyBoard");var t=s[this.data.editType];this.setData({isDrawerOpen:!0,title:t})},fetchPickUpInfo:function(t,e){var i=this;t&&e&&(0,a.Up)({api:"mtop.taobao.idle.wx.selfpick.info.get",data:{itemId:String(t),chatId:String(e)}}).then((function(t){t.data.info?i.setData({pickUpInfo:t.data.info,needFillin:!1}):i.setData({needFillin:!0}),i.setEditType(),i.setData({pickUpInfoFetched:!0})})).catch((function(t){n("获取自提信息失败",t)}))},setEditType:function(){this.data.seller&&this.data.needFillin?this.setData({editType:"add"}):this.data.seller&&!this.data.needFillin?this.setData({editType:"edit"}):this.setData({editType:"view"})}}})}},function(t){t.O(0,[9986,2993],(function(){return"JMpn",t(t.s="JMpn")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-im/pages/chat-room/components/pickup-tips/index.js'});require("sub-package-im/pages/chat-room/components/pickup-tips/index.js");