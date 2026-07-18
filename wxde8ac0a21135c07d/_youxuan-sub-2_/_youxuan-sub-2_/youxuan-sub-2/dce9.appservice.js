$gwx45_XC_168=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_168 || [];
function gz$gwx45_XC_168_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_168_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_168_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_168_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onQrcodeClose'])
Z([3,'noop'])
Z([[7],[3,'show']])
Z([3,'center'])
Z([1,101])
Z([3,'qrcode-dialog'])
Z(z[0])
Z([3,'btn-close'])
Z([3,'icon-close'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/mpe/1b92d902830abf6fb2a693319e94abe43160.png'])
Z([3,'content'])
Z([3,'qrcode'])
Z([[7],[3,'qrcodeUrl']])
Z(z[13])
Z([[9],[[8],'width',[1,'320rpx']],[[8],'height',[1,'320rpx']]])
Z([[7],[3,'encryptedOrderId']])
Z(z[12])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/mpe/9fc25473df9f1288838ebb51c72aa7c2338.png'])
Z([[2,'!'],[[7],[3,'encryptedOrderId']]])
Z([3,'getOrderQRCode'])
Z([3,'refresh-btn'])
Z([a,[3,'btn-icon '],[[2,'?:'],[[7],[3,'loading']],[1,'loading'],[1,'']]])
Z(z[18])
Z([3,'https://p0.meituan.net/mpe/31bb040ef2ea4856b8050252ac557b3f587.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_168_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_168_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_168=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_168=true;
var x=['./youxuan-sub-2/dce9.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_168_1()
var oJZB=_mz(z,'agde',['bind:close',0,'catch:touchmove',1,'show',1,'type',2,'zIndex',3],[],e,s,gg)
var cKZB=_n('view')
_rz(z,cKZB,'class',5,e,s,gg)
var oLZB=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var lMZB=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(oLZB,lMZB)
_(cKZB,oLZB)
var aNZB=_n('view')
_rz(z,aNZB,'class',11,e,s,gg)
var ePZB=_n('view')
_rz(z,ePZB,'class',12,e,s,gg)
var bQZB=_v()
_(ePZB,bQZB)
if(_oz(z,13,e,s,gg)){bQZB.wxVkey=1
var oRZB=_mz(z,'aebi',['src',14,'webpConf',1],[],e,s,gg)
_(bQZB,oRZB)
}
else if(_oz(z,16,e,s,gg)){bQZB.wxVkey=2
}
else{bQZB.wxVkey=3
var xSZB=_mz(z,'image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(bQZB,xSZB)
}
bQZB.wxXCkey=1
bQZB.wxXCkey=3
bQZB.wxXCkey=3
_(aNZB,ePZB)
var tOZB=_v()
_(aNZB,tOZB)
if(_oz(z,20,e,s,gg)){tOZB.wxVkey=1
var oTZB=_mz(z,'view',['bind:tap',21,'class',1],[],e,s,gg)
var fUZB=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(oTZB,fUZB)
_(tOZB,oTZB)
}
tOZB.wxXCkey=1
tOZB.wxXCkey=3
_(cKZB,aNZB)
_(oJZB,cKZB)
_(r,oJZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_168";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_168();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/dce9.wxml'] = [$gwx45_XC_168, './youxuan-sub-2/dce9.wxml'];else __wxAppCode__['youxuan-sub-2/dce9.wxml'] = $gwx45_XC_168( './youxuan-sub-2/dce9.wxml' );
	;__wxRoute = "youxuan-sub-2/dce9";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/dce9.js";define("youxuan-sub-2/dce9.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,r=require("./_api.js").qw.Component,t=e().yx_req("./7ad3.js"),n=e().yx_req("./1838.js")(e().yx_req("./9af8.js")),o=e().yx_req("./2ed2.js"),d=require("./3eaa.js"),a=e().yx_req("./b8a1.js")(r),s=require("./3cac.js"),i=e(),c="<SelfLiftQRPopup>";a(new(function(){function e(){this.methods={getOrderQRCode:function(e){var r=this;return(0,n.default)(t.mark((function n(){var a,s,u,p,l,g,f;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.data.orderId){t.next=4;break}return o.log.warn(c,"[getOrderQRCode] orderId为空"),t.abrupt("return");case 4:return s="请凭二维码提货",u="",p="",t.prev=7,r.setData({loading:!0}),o.log.info(c,"[getOrderQRCode] 开始获取加密订单号"+a),t.next=12,i.$order.getEncryptedOrderId(a,!1);case 12:if(!(u=t.sent)){t.next=32;break}return l="",t.prev=15,t.next=18,(0,d.getOrderQrCode)({encryptStr:u});case 18:g=t.sent,l=null==g?void 0:g.qrCodeUrl,t.next=29;break;case 22:return t.prev=22,t.t0=t.catch(15),o.log.warn(c,"[getOrderQrCode] 接口失败 "+t.t0),t.next=27,(0,d.generateQRCode)({text:u});case 27:f=t.sent,l=null==f?void 0:f.url;case 29:l?(o.log.info(c,"[getOrderQRCode] 获取到了订单 "+a+" 的二维码为 "+l),p=l):o.log.warn(c,"[getOrderQRCode] 没有获取到绘制的二维码，开始本地绘制",u),t.next=35;break;case 32:o.log.warn(c,"[getOrderQRCode] 订单 "+a+" 的加密二维码没有获取到呀~"),s="二维码加载失败，请点击刷新",e&&i.page().toast("刷新失败，请重试");case 35:t.next=41;break;case 37:t.prev=37,t.t1=t.catch(7),o.log.warn(c,"[getOrderQRCode] 请求订单 "+a+" 的二维码接口失败了！",t.t1),s="二维码加载失败，请点击刷新";case 41:return t.prev=41,r.setData({loading:!1,title:s,encryptedOrderId:u,qrcodeUrl:p},(function(){u&&!p&&r.drawQRCode(u)})),t.finish(41);case 44:case"end":return t.stop()}}),n,null,[[7,37,41,44],[15,22]])})))()},drawQRCode:function(e){s.qrcode("popupQrCode",e,480,480,this)},onQrcodeClose:function(){this.triggerEvent("close")}},this.properties={show:{type:Boolean,value:!1,observer:function(e){e&&!this.data.encryptedOrderId&&this.getOrderQRCode()}},orderId:{type:String,value:""}},this.data={loading:!0,title:"请凭二维码提货",encryptedOrderId:"",qrcodeUrl:""}}return e.prototype.ready=function(){},e}()));
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/dce9.js'});require("youxuan-sub-2/dce9.js");