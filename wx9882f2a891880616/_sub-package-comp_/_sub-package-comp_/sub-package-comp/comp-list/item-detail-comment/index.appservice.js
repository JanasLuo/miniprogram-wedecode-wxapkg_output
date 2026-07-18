$gwx7_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
function gz$gwx7_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comment'])
Z([3,'handleCommentAppear'])
Z([3,'input-box-wrap'])
Z([[2,'>'],[[6],[[7],[3,'itemsOut']],[3,'length']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'itemsOut']],[3,'length']],[1,0]])
Z([3,'comment-list'])
Z([[7],[3,'itemsOut']])
Z([3,'index'])
Z([3,'handleMoreActionShow'])
Z([3,'handleReplyBoxShow'])
Z([3,'comment-item'])
Z([[7],[3,'item']])
Z([a,[3,'回复 '],[[6],[[7],[3,'item']],[3,'reporterNick']],[3,'：']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'idleUserTagInfo']],[[6],[[6],[[7],[3,'item']],[3,'idleUserTagInfo']],[3,'showTagList']]])
Z([[6],[[7],[3,'item']],[3,'reply']])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'comment-item comment-item-reply'])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z([[2,'&&'],[[7],[3,'hasMoreThen90Comment']],[[2,'<='],[[6],[[7],[3,'items']],[3,'length']],[1,3]]])
Z([[2,'&&'],[[7],[3,'items']],[[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,3]]])
Z(z[5])
Z([[7],[3,'moreShow']])
Z([3,'commment-list-wrap'])
Z([3,'handleCommentListScrol'])
Z([3,'handleCommentListScrolToTower'])
Z([3,'comment-pop'])
Z([1,true])
Z([[7],[3,'items']])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z(z[14])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[18])
Z(z[11])
Z([a,z[12][1],z[12][2],z[12][3]])
Z(z[13])
Z([[7],[3,'hasMoreThen90Comment']])
Z([[7],[3,'hasMore']])
Z(z[3])
Z(z[4])
Z([[7],[3,'isIphoneX']])
Z([[7],[3,'commentShow']])
Z([3,'10000'])
Z([[7],[3,'replyShow']])
Z(z[53])
Z([[7],[3,'moreActionShow']])
Z(z[53])
Z([3,'more-action-wrap'])
Z([[6],[[7],[3,'currentItemContenxt']],[3,'reportOwner']])
Z([[2,'!'],[[6],[[7],[3,'currentItemContenxt']],[3,'reportOwner']]])
Z(z[51])
Z([[7],[3,'realPersonConfirmShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_3=true;
var x=['./sub-package-comp/comp-list/item-detail-comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_3_1()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var xQ=_n('appear')
_rz(z,xQ,'bind:appear',1,e,s,gg)
_(bO,xQ)
var oR=_n('view')
_rz(z,oR,'class',2,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,4,e,s,gg)){cT.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
_(bO,oR)
var hU=_n('view')
_rz(z,hU,'class',5,e,s,gg)
var cW=_v()
_(hU,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_mz(z,'view',['bind:longtap',8,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],aZ,lY,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,13,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(t1,b3)
var x5=_v()
_(t1,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['bind:longtap',16,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,21,c8,f7,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,14,o6,aZ,lY,gg,x5,'item','index','index')
return t1
}
cW.wxXCkey=2
_2z(z,6,oX,e,s,gg,cW,'item','index','index')
var oV=_v()
_(hU,oV)
if(_oz(z,22,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(bO,hU)
var oP=_v()
_(bO,oP)
if(_oz(z,23,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(r,bO)
var lCB=_mz(z,'drawer',['id',24,'visible',1],[],e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',26,e,s,gg)
var oHB=_mz(z,'scroll-view',['bindscroll',27,'bindscrolltolower',1,'class',2,'scrollY',3],[],e,s,gg)
var fKB=_v()
_(oHB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'view',['bind:longtap',33,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],oNB,hMB,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,38,oNB,hMB,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
_(cOB,lQB)
var tSB=_v()
_(cOB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_mz(z,'view',['bind:longtap',41,'bind:tap',1,'class',2,'data-item',3,'data-replyplaceholder',4],[],oVB,bUB,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,46,oVB,bUB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=2
_2z(z,39,eTB,oNB,hMB,gg,tSB,'item','index','index')
return cOB
}
fKB.wxXCkey=2
_2z(z,31,cLB,e,s,gg,fKB,'item','index','index')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,47,e,s,gg)){xIB.wxVkey=1
}
var oJB=_v()
_(oHB,oJB)
if(_oz(z,48,e,s,gg)){oJB.wxVkey=1
var h1B=_n('loading')
_(oJB,h1B)
}
xIB.wxXCkey=1
oJB.wxXCkey=1
oJB.wxXCkey=3
_(aDB,oHB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,49,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,50,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,51,e,s,gg)){bGB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(lCB,aDB)
_(r,lCB)
var o2B=_mz(z,'drawer',['visible',52,'zindex',1],[],e,s,gg)
_(r,o2B)
var c3B=_mz(z,'drawer',['visible',54,'zindex',1],[],e,s,gg)
_(r,c3B)
var o4B=_mz(z,'drawer',['visible',56,'zindex',1],[],e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',58,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,59,e,s,gg)){a6B.wxVkey=1
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,60,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,61,e,s,gg)){e8B.wxVkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
_(o4B,l5B)
_(r,o4B)
var b9B=_n('real-person-confirm')
_rz(z,b9B,'visible',62,e,s,gg)
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/item-detail-comment/index.wxml'] = [$gwx7_XC_3, './sub-package-comp/comp-list/item-detail-comment/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/item-detail-comment/index.wxml'] = $gwx7_XC_3( './sub-package-comp/comp-list/item-detail-comment/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/item-detail-comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/item-detail-comment/index.js";define("sub-package-comp/comp-list/item-detail-comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[7757],{ba39:function(t,e,a){var i,n=a("BDsD"),o=a("r7nm"),r=a("3+UJ"),m=200;(0,o.D)()&&(m=300);var s=r.OB.systemInfo,c=!1;-1!==(null===(i=null==s?void 0:s.model)||void 0===i?void 0:i.indexOf("iPhone 12 Pro"))&&(c=!0),Component({properties:{itemId:{type:Number,value:0},itemData:{type:Object,value:{}},formScene:{type:String,value:""},isSelf:{type:Boolean,value:!1}},data:{commentData:[],itemsOut:[],items:[],moreShow:!1,commentShow:!1,pageNumber:1,hasMore:!0,requesting:!1,replyShow:!1,moreActionShow:!1,replyPlaceholderText:"",autoFocus:!1,isIphoneX:r.OB.isIphoneX,content:"",currentItemContenxt:{},canTriggerTap:!0,loginUserId:0,realPersonConfirmShow:!1,hasMoreThen90Comment:!1,keyboardHeight:0,alwaysEmbed:c},attached:function(){var t=this,e=r.EA.$getUserInfo().munb;this.setData({loginUserId:e}),this.fetchData(),wx.onKeyboardHeightChange((function(e){t.setData({keyboardHeight:e.height})}))},methods:{trackerReport:function(t,e,a){void 0===a&&(a={}),a=(0,n.pi)({type:this.properties.isSelf?0:1,itemId:this.properties.itemId,formScene:this.properties.formScene},a),"clk"===t&&r.ap.clkReport(e,a),"exp"===t&&r.ap.expReport(e,a),"other"===t&&r.ap.otherReport(e,a)},fetchData:function(){var t=this;this.data.requesting||(this.setData({requesting:!0}),(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.list",v:"1.0",data:{itemId:this.properties.itemId,pageNumber:this.data.pageNumber,rowsPerPage:20}}).then((function(e){var a=e.data,i=a.items,n=!1;i=i.filter((function(t){var e=new Date(t.reportTime);return!((new Date).valueOf()-e.valueOf()>7776e6&&(n=!0,1))})),t.setData({hasMoreThen90Comment:n}),1===t.data.pageNumber&&(i.length>3&&t.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_allcommentExp"),t.setData({itemsOut:i.slice(0,3)})),t.setData({commentData:a,items:t.data.items.concat(i),pageNumber:t.data.pageNumber+1,hasMore:a.nextPage,requesting:!1})})).catch((function(e){t.setData({requesting:!1})})))},handleMoreCommentShow:function(){this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_allcommentClk"),this.setData({moreShow:!0})},handleCommentInput:function(t){var e=t.detail.value;this.setData({content:e})},handleCommentSend:function(t){var e=this;(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.publish",v:"1.0",data:{bizType:"0",content:this.data.content,itemId:this.properties.itemId,sellerId:this.properties.itemData.sellerDO.sellerId,sellerNick:this.properties.itemData.sellerDO.nick,title:this.properties.itemData.itemDO.title},needLogin:!0,ecode:1}).then((function(t){(0,r.CF)("留言成功");var a=e.data.items;a.unshift(t.data.comment),e.setData({commentShow:!1,items:a,itemsOut:a.slice(0,3),content:"",commentData:(0,n.pi)((0,n.pi)({},e.data.commentData),{totalCount:e.data.commentData.totalCount+1})})})).catch(this.handleCommentError.bind(this))},handleReplySend:function(){var t,e=this,a=this.data.currentItemContenxt;t=a.parentCommentId?{replyCommentId:a.commentId,beReplierId:a.reporterId,beReplierNick:a.reporterNick,parentCommentId:a.parentCommentId,parentCommenterId:a.parentCommenterId,parentCommenterNick:a.parentCommenterNick}:{replyCommentId:a.commentId,beReplierId:a.reporterId,beReplierNick:a.reporterNick,parentCommentId:a.commentId,parentCommenterId:a.reporterId,parentCommenterNick:a.reporterNick},(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.reply",v:"1.0",data:(0,n.pi)({bizType:"0",content:this.data.content,itemId:this.properties.itemId,sellerId:this.properties.itemData.sellerDO.sellerId,sellerNick:this.properties.itemData.sellerDO.nick,title:this.properties.itemData.itemDO.title},t),needLogin:!0,ecode:1}).then((function(t){(0,r.CF)("回复留言成功");var a=e.data.items.filter((function(e){return e.commentId!=t.data.commentId}));a.unshift(t.data.comment),e.setData({replyShow:!1,items:a,itemsOut:a.slice(0,3),content:"",commentData:(0,n.pi)((0,n.pi)({},e.data.commentData),{totalCount:e.data.commentData.totalCount+1})})})).catch(this.handleCommentError.bind(this))},handleCommentError:function(t){var e,a=null===(e=null==t?void 0:t.ret)||void 0===e?void 0:e[0];"FAIL_BIZ_COMMENT_REAL_VERIFY"===((null==a?void 0:a.split("::"))||[])[0]?this.setData({realPersonConfirmShow:!0}):(0,r.CF)("留言失败，请稍后重试")},handleCommentListScrolToTower:function(){this.fetchData()},handleCommentListScrol:function(t){0===t.detail.scrollTop&&(null==t?void 0:t.stopPropagation)&&t.stopPropagation()},handleCommentListHide:function(){this.setData({moreShow:!1})},getCommentStatus:function(){return"在线"!==this.properties.itemData.itemDO.itemStatusStr?((0,r.CF)("卖出和下架宝贝不支持留言~"),!1):r.EA.$checkUserLoginAndGoLogin()},handleCommentBoxShow:function(t){var e=this;if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_sendcommentClk"),!this.getCommentStatus())return!1;this.data.canTriggerTap?(this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_JBSCcommentExp"),this.setData({commentShow:!0},(function(){setTimeout((function(){e.setData({autoFocus:!0})}),m)}))):this.setData({canTriggerTap:!0})},handleReplyBoxShow:function(t){var e=this;if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_sendcommentClk"),!this.getCommentStatus())return!1;this.data.canTriggerTap?(this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_JBSCcommentExp"),this.setData({replyShow:!0,replyPlaceholderText:t.currentTarget.dataset.replyplaceholder,currentItemContenxt:t.currentTarget.dataset.item},(function(){setTimeout((function(){e.setData({autoFocus:!0})}),m)}))):this.setData({canTriggerTap:!0})},handleComment:function(){if(this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentClk"),!this.getCommentStatus())return!1;this.data.items.length>3?this.handleMoreCommentShow():this.handleCommentBoxShow()},handleMoreActionShow:function(t){var e=this;if(!r.EA.$checkUserLoginAndGoLogin())return!1;this.setData({currentItemContenxt:t.currentTarget.dataset.item,canTriggerTap:!1},(function(){e.setData({moreActionShow:!0})}))},handleMoreActionHide:function(){this.setData({moreActionShow:!1})},handleDelAction:function(){var t=this;this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentdeleteClk");var e=this.data.currentItemContenxt.commentId;(0,r.Up)({api:"mtop.taobao.idle.weixin.comment.delete",v:"1.0",data:{itemId:this.properties.itemId,commentId:this.data.currentItemContenxt.commentId}}).then((function(a){(0,r.CF)("留言删除成功");var i=t.data.items;i.forEach((function(t){t.commentId===e&&(t.content="该留言已删除"),t.reply.forEach((function(t){t.commentId===e&&(t.content="该留言已删除")}))})),t.setData({items:i,itemsOut:i.slice(0,3),moreActionShow:!1})}))},handleReportAction:function(){var t=this.data.currentItemContenxt;this.trackerReport("clk","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentreportClk"),(0,r.WO)(t.reportUrl)},handleCommentAppear:function(){this.trackerReport("exp","/idleFishWechatMiniProgram.pageItem.wxMini_pageItem_commentExp",{nocomment:this.data.items.length?1:0})}}})}},function(t){t.O(0,[9986,2993],(function(){return"ba39",t(t.s="ba39")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/item-detail-comment/index.js'});require("sub-package-comp/comp-list/item-detail-comment/index.js");