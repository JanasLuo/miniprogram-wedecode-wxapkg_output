$gwx5_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_6 || [];
function gz$gwx5_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'itemTap'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'topicName']],[[2,'!'],[[7],[3,'hideTopicName']]]])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'imgs']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_6=true;
var x=['./package/component/topic-list-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_6_1()
var xQ=_n('view')
_rz(z,xQ,'catchtap',0,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,1,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,2,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/topic-list-card/index.wxml'] = [$gwx5_XC_6, './package/component/topic-list-card/index.wxml'];else __wxAppCode__['package/component/topic-list-card/index.wxml'] = $gwx5_XC_6( './package/component/topic-list-card/index.wxml' );
	;__wxRoute = "package/component/topic-list-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/topic-list-card/index.js";define("package/component/topic-list-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t;(t=require("../../../utils/debounce"))&&t.__esModule;Component({properties:{item:{type:Object},hideTopicName:Boolean,index:Number,itemEvent:String,zanEvent:String,replyEvent:String,imgEvent:String},data:{showPoster:!1,shareSheetShow:!1,shareData:""},pageLifetimes:{show:function(){this.setData({showPoster:!1})}},methods:{imageError:function(t){console.error(t)},itemImgTap:function(t){var e=t.currentTarget.dataset,a=e.index,i=e.imgs;i=i.map((function(t){return t.imgUrl})),wx.previewImage({current:i[a],urls:i}),this.data.imgEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.imgEvent)},itemTap:function(){this.data.itemEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.itemEvent),wx.navigateTo({url:"/package/pages/topic-detail/index?id=".concat(this.data.item.id)})},addLike:function(){var t=this.data,e=t.item,a=e.id,i=e.type,n=(t.item,{objectid:a,bizType:i,index:t.index});this.triggerEvent("addLike",n),this.data.zanEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.zanEvent)},replyTap:function(){var t=this.data.item.id;wx.navigateTo({url:"/package/pages/topic-reply/index?id=".concat(t)}),this.data.replyEvent&&getApp().ah_stat().Event.stat("evt","click",this.data.replyEvent)},topicTap:function(t){var e=t.currentTarget.dataset,a=e.item.topicId;e.item;this.data.hideTopicName||wx.navigateTo({url:"/package/pages/topic-aggregation/index?id=".concat(a)})}}});
},{isPage:false,isComponent:true,currentFile:'package/component/topic-list-card/index.js'});require("package/component/topic-list-card/index.js");