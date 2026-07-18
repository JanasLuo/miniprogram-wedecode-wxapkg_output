$gwx5_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_4 || [];
function gz$gwx5_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_4=true;
var x=['./package/component/reply/reply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/reply/reply.wxml'] = [$gwx5_XC_4, './package/component/reply/reply.wxml'];else __wxAppCode__['package/component/reply/reply.wxml'] = $gwx5_XC_4( './package/component/reply/reply.wxml' );
	;__wxRoute = "package/component/reply/reply";__wxRouteBegin = true;__wxAppCurrentFile__="package/component/reply/reply.js";define("package/component/reply/reply.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/club/web-client.js"),e=require("../../../requests/request.js"),a=require("../../../service/user.js"),i=require("../../../utils/club/dialog.js"),s=getApp(),o=!1,n=null;function r(o,n,r){var d="";if(n&&n.length>0)for(var c=0;c<n.length;c++){var u=n[c];d+=u.url+","+u.width+","+u.height,c<n.length-1&&(d+="|")}var g=a.getUser();if(0==o.data.objectType)t.pPost("/v1/api/club/reply/addreply",{content:r.content,topicid:o.data.objectId,targetreplyid:o.data.replyId||0,imgs:d,bbsid:o.data.bbsId},(function(t){i.hide(),t&&0==t.returncode?(s.globalData.replyCallback=t.result,console.log(t.result),wx.showToast({title:"发布成功",icon:"success",duration:2e3}),o.reloadreply(t),o.close()):t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3}),o.setData({submitting:!1})}),(function(){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}));else if(28==o.data.objectType||27==o.data.objectType)console.log(g),e.postLiveComments({data:{appid:o.data.objectType,txtcontent:r.content,objid:o.data.objectId,TargetReplyId:o.data.replyId||0,phonetype:s.globalData.autohomeua,authorization:g.session,auth:g.session,encoding:"utf-8",datatype:"json"}}).then((function(t){i.hide(),t&&0==t.returncode?(wx.showToast({title:"发布成功",icon:"success",duration:2e3}),o.reloadreply(t),o.close()):t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3}),o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}));else if(27==o.data.appid){if(!l())return wx.showToast({title:"两次发言间隔不能小于10秒！",icon:"none",duration:2e3}),void o.setData({submitting:!1});e.AddHtReply({data:{replyContent:r.content,postId:o.data.objectId,parentId:o.data.replyId||0,appid:o.data.appid,uc_ticket:g.session}}).then((function(t){if(i.hide(),t&&0==t.returncode){wx.showToast({title:"发布成功",icon:"success",duration:2e3});try{wx.setStorageSync("CommentTime",(new Date).getTime())}catch(t){}o.reloadreply(t),o.close()}else t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3});o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}))}else{if(!l())return wx.showToast({title:"两次发言间隔不能小于10秒！",icon:"none",duration:2e3}),void o.setData({submitting:!1});4==o.data.chejiahaotype&&o.setData({appid:21}),e.replyCommentsCreate({data:{platform:getApp().globalData.isIos?2:3,txtcontent:r.content,objid:o.data.objectId,targetreplyid:o.data.replyId||0,appid:o.data.appid,userId:g.userid}}).then((function(t){if(console.log(t),i.hide(),t&&0==t.returncode){wx.showToast({title:"发布成功",icon:"success",duration:2e3});try{wx.setStorageSync("CommentTime",(new Date).getTime())}catch(t){}o.reloadreply(t),o.close()}else t&&t.message?wx.showToast({title:t.message,icon:"none",duration:2e3}):wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3});o.setData({submitting:!1})})).catch((function(t){o.setData({submitting:!1}),i.hide(),wx.showToast({title:"网络异常，请重试",icon:"none",duration:2e3})}))}}function l(){var t=!0;try{var e=wx.getStorageSync("CommentTime");if(e)(new Date).getTime()-e<1e4&&(t=!1)}catch(t){}return t}Component({properties:{cursorspacing:{type:Number,value:120},objectType:{type:String,value:"0"},bbsId:{type:String,value:"0"},replyId:{type:String,value:"0"},replyContent:{type:String,value:""},title:{type:String,value:""},objectId:{type:String,value:"0"},rMemberName:{type:String,value:""},appid:{type:String,value:"1"},chejiahaotype:{type:String,value:"0"},rPlaceholder:{type:String,value:"说点什么吧..."},focus:{type:Boolean}},data:{title:"",replyContent:"",replyId:0,objectId:0,bbsId:0,imageList:[],objectType:0,submitting:!1,disableSubmit:!0,text:"",rPlaceholder:"说点什么吧...",showErrorTip:!1,errorTip:"",rMemberName:"",txtcontent:"",appid:1,chejiahaotype:0},methods:{close:function(t){this.triggerEvent("closereply")},reloadreply:function(t){this.triggerEvent("reloadreply",t)},inputtext:function(t){var e=t.detail.value,a=e&&e.replace(/^\s+|\s+$/g,"").length>0||this.data.imageList.length>0;this.setData({disableSubmit:!a,text:e})},deleteImage:function(t){o=!0;var e=this;wx.showModal({title:"提示",content:"您确定删除该图片吗？",success:function(a){if(a.confirm){var i=t.target.dataset.src,s=[];e.data.imageList.forEach((function(t){t!=i&&s.push(t)})),e.setData({imageList:s});var o=e.data.text,n=o&&o.replace(/^\s+|\s+$/g,"").length>0||e.data.imageList.length>0;e.setData({disableSubmit:!n})}},complete:function(){o=!1}})},previewImage:function(t){if(!o){var e=t.target.dataset.src;wx.previewImage({current:e,urls:this.data.imageList})}},bindsubmit:function(t){this.data.disableSubmit||this.data.submitting||this.setData({focus:!1})},submit:function(e){var s=this,o=e.detail.value,n=(s.data.imageList,a.getUser());this.data.disableSubmit||this.data.submitting||(e.detail.value.content||0!=this.data.imageList.length)&&(this.setData({submitting:!0}),i.loading("发布中..."),s.data.imageList.length>0?t.uploadImg(this.data.imageList.slice(0),n.userid,(function(t){r(s,t.reverse(),o)})):r(s,[],o))},submit2:function(e){var s=this,o={content:e.detail.value},n=(s.data.imageList,a.getUser());this.data.disableSubmit||this.data.submitting||(e.detail.value||0!=this.data.imageList.length)&&(this.setData({submitting:!0}),i.loading("发布中..."),s.data.imageList.length>0?t.uploadImg(this.data.imageList.slice(0),n.userid,(function(t){r(s,t.reverse(),o)})):r(s,[],o))},lineChange:function(t){console.log(t);var e=t.detail.lineCount,a=parseInt(this.data.cursorspacing)-40*(e-1);a=a>=0?a:0,console.log(a),this.setData({cursorspacing:a})},showErrorTip:function(t){var e=this;e.setData({showErrorTip:!0,errorTip:t}),n&&clearTimeout(n),n=setTimeout(function(){e.setData({showErrorTip:!1,errorTip:""})}.bind(e),3e3)}}});
},{isPage:false,isComponent:true,currentFile:'package/component/reply/reply.js'});require("package/component/reply/reply.js");