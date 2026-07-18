$gwx16_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_15 || [];
function gz$gwx16_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toComment'])
Z([3,'comment-item'])
Z([[2,'==='],[[6],[[7],[3,'commentData']],[3,'featured']],[1,1]])
Z([3,'item-body'])
Z([[2,'&&'],[[7],[3,'isOverFlow']],[[2,'!'],[[7],[3,'isShowMore']]]])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_15=true;
var x=['./pages/show/detail/components/comment-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_15_1()
var aPD=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,2,e,s,gg)){tQD.wxVkey=1
}
var eRD=_n('view')
_rz(z,eRD,'class',3,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,4,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,5,e,s,gg)){oTD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
_(aPD,eRD)
tQD.wxXCkey=1
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = [$gwx16_XC_15, './pages/show/detail/components/comment-item/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-item/index.wxml'] = $gwx16_XC_15( './pages/show/detail/components/comment-item/index.wxml' );
	;__wxRoute = "pages/show/detail/components/comment-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/comment-item/index.js";define("pages/show/detail/components/comment-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../../../../../config/show/showConfig"),t="https://p0.meituan.net/scarlett/3c0ede79eada44166e3c2f91c653d551653.png",n="https://p0.meituan.net/scarlett/58d381a026a5310ee9ce3fb811aea782933.png",a=getApp();Component({ready:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function a(r,i){try{var o=t[r](i),s=o.value}catch(e){return void n(e)}if(!o.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){var n,a,r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getClientHeight(".text1");case 2:return n=t.sent,t.next=5,e.getClientHeight(".text2");case 5:t.sent>n&&e.setData({isOverFlow:!0}),a=new Date(e.properties.commentData.updateTime).getMonth()+1+"月"+new Date(e.properties.commentData.updateTime).getDate()+"日",r=e.properties.commentData.commentCity,e.setData({info:(a||"")+"  "+(r||"")}),e.handleStars(),e.setData({list:e.properties.commentData.images?e.properties.commentData.images.map((function(e){return e.mediaUrl})):[]});case 12:case"end":return t.stop()}}),t,e)})))()},properties:{commentData:{type:Object,default:function(){return{}}},noTopWarn:{type:Boolean,default:!1}},data:{stars:[],list:[],text:"",isShowMore:!1,isOverFlow:!1,info:null},methods:{handleStars:function(){var e=[];if(this.properties.commentData.score)switch(this.properties.commentData.score){case 1:e=[n];break;case 2:e=[t];break;case 3:e=[t,n];break;case 4:e=[t,t];break;case 5:e=[t,t,n];break;case 6:e=[t,t,t];break;case 7:e=[t,t,t,n];break;case 8:e=[t,t,t,t];break;case 9:e=[t,t,t,t,n];break;case 10:e=[t,t,t,t,t]}for(;e.length<5;)e.push("https://p0.meituan.net/scarlett/c3561344a11226568586725622db7095842.png");this.setData({stars:e})},getClientHeight:function(e){var t=this;return new Promise((function(n,a){wx.createSelectorQuery().in(t).select(e).boundingClientRect((function(e){e.height?n(e.height):a()})).exec()}))},onShowMore:function(){this.setData({isShowMore:!0})},previewImage:function(e){this.statsHandler("commentImgClick");var t=e.currentTarget.dataset.src;wx.previewImage({current:t,urls:this.data.list})},toComment:function(){var t=(0,e.getYanchuUrlPrefix)()+"/comments/detail/"+this.properties.commentData.commentId,n=this.properties.noTopWarn;this.statsHandler("commentClick"),n&&(t+="?noTopWarn=1"),wx.navigateTo({url:"/pages/showsubs/webview/webview?url="+encodeURIComponent(t)})},statsHandler:function(e){var t={city_id:a.getPropSafely("$location.city.id",a,10),performance_id:this.data.commentData.projectId,commentId:this.data.commentData.commentId};this.triggerEvent("statsHandler",e,t)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/comment-item/index.js'});require("pages/show/detail/components/comment-item/index.js");