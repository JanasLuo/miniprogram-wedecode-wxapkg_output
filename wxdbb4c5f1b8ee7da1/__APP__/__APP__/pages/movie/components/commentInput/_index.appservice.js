$gwx_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_36 || [];
function gz$gwx_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'container '],[[2,'?:'],[[2,'||'],[[7],[3,'isShowSend']],[[2,'>'],[[6],[[7],[3,'replyContent']],[3,'length']],[1,0]]],[1,'container-send'],[1,'']]])
Z([[2,'&&'],[[7],[3,'replyContent']],[[2,'>'],[[7],[3,'count']],[1,0]]])
Z([[2,'||'],[[7],[3,'isShowSend']],[[2,'>'],[[6],[[7],[3,'replyContent']],[3,'length']],[1,0]]])
Z([3,'replyScroll'])
Z([3,'reply-comment scroll-view-stats'])
Z([3,'b_movie_cwecd8x7_mc'])
Z([[9],[[8],'movie_id',[[6],[[6],[[7],[3,'ocm']],[3,'movie']],[3,'id']]],[[8],'custom',[[8],'commentId',[[6],[[7],[3,'ocm']],[3,'id']]]]])
Z([[7],[3,'total']])
Z([[7],[3,'isShowShareButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_36=true;
var x=['./pages/movie/components/commentInput/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_36_1()
var cPS=_n('view')
_rz(z,cPS,'class',0,e,s,gg)
var hQS=_v()
_(cPS,hQS)
if(_oz(z,1,e,s,gg)){hQS.wxVkey=1
}
var oRS=_v()
_(cPS,oRS)
if(_oz(z,2,e,s,gg)){oRS.wxVkey=1
}
else{oRS.wxVkey=2
var oTS=_mz(z,'view',['bindtap',3,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var lUS=_v()
_(oTS,lUS)
if(_oz(z,7,e,s,gg)){lUS.wxVkey=1
}
lUS.wxXCkey=1
_(oRS,oTS)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,8,e,s,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
}
hQS.wxXCkey=1
oRS.wxXCkey=1
_(r,cPS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/movie/components/commentInput/_index.wxml'] = [$gwx_XC_36, './pages/movie/components/commentInput/_index.wxml'];else __wxAppCode__['pages/movie/components/commentInput/_index.wxml'] = $gwx_XC_36( './pages/movie/components/commentInput/_index.wxml' );
	;__wxRoute = "pages/movie/components/commentInput/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/movie/components/commentInput/_index.js";define("pages/movie/components/commentInput/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed"),e=require("../../scripts/comment").formatWriteComment,o=getApp();o.MovieComponent({behaviors:[t],data:{bottom:0,isShowSend:!1,replyContent:"",placeholder:"友善发言是交流的起点",flag:!0,isShowShareButton:!1,wordsTip:"",isKeyboardFocus:!1},watch:{relyFocus:function(t){!1===t&&(this.bindblurTap(),this.setData({flag:!1}))}},properties:{ocm:{type:Object,value:{}},relyFocus:{type:Boolean,value:!1},tips:{type:String,value:""},isLogin:{type:Boolean,value:!1,observer:function(t){this.setData({isLogin:t})}},total:{type:String,value:""}},methods:{txtChange:function(t){var e=t.detail.value;this.refreshStatus(e),this.setData({replyContent:e})},refreshStatus:function(t){var o=!!((t=e(t||""))&&t.length>=1);this.validate(t),this.setData({isTipCount:o})},validate:function(t){var e=500-t.length,o="还可以输入"+e+"字";0===e&&wx.showToast({title:"字数限制500字以内",icon:"none"}),this.setData({count:e,wordsTip:o})},bindblurTap:function(t){this.triggerEvent("reSetReply","input"),this.setData({bottom:0,isShowSend:!1,placeholder:"友善发言是交流的起点",isKeyboardFocus:!1})},keyboardShow:function(t){var e=t.detail.height,i=this.data.ocm,a=i.movieId,s=i.id;(this.data.flag||this.data.relyFocus)&&(e||(e=265),this.setData({bottom:e,isShowSend:!0,isKeyboardFocus:!0})),o.page().stats("b_lr3ws4kg",{movie_id:a,custom:{commentId:s}})},toggleEdit:function(){var t=this.data.ocm;t.movieId,t.id,this.setData({relyFocus:!0})},saveReplyTap:function(){var t=this.data.isTipCount,e=o.page();t?(this.triggerEvent("saveReplyTap",this.data.replyContent),this.reSetReply()):(e.toast("内容不能为空"),this.reSetReply())},reSetReply:function(){this.setData({bottom:0,placeholder:"友善发言是交流的起点",relyFocus:!1,replyContent:"",isTipCount:!1,count:0})},toggleApprove:function(){this.triggerEvent("toggleApprove","testbox")},shareTap:function(){var t=this.data.ocm,e=o.page(),i=this.data.isShowShareButton;if("pages/commentsub/topic"===e.route||"pages/commentsub/my-discussion"===e.route){var a="";t.content=t.content||[],t.content.length&&t.content.forEach((function(t){a+=t.text})),e.getContentFromInput(a),this.setData({isShowShareButton:!i})}else this.triggerEvent("shareTap")},closeTip:function(){this.data.isShowShareButton&&this.setData({isShowShareButton:!1})},replyScroll:function(){this.triggerEvent("toggleModalScroll")},shareCircle:function(t){var e=o.page();e&&e.shareCircle&&(this.closeTip(),e.shareCircle(t))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/movie/components/commentInput/_index.js'});require("pages/movie/components/commentInput/_index.js");