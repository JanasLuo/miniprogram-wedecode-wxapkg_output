$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container-abs'])
Z([3,'background:#fff;'])
Z([3,'item-wrap'])
Z([[7],[3,'addresses']])
Z([[6],[[7],[3,'item']],[3,'address_view_id']])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'address_source']],[1,11]])
Z([3,'touchE'])
Z([3,'touchM'])
Z([3,'touchS'])
Z([3,'address-list-item'])
Z([[7],[3,'index']])
Z([a,[3,'right:'],[[6],[[7],[3,'item']],[3,'right']],[3,'px']])
Z([[2,'?:'],[[7],[3,'poi_id']],[1,'onClickAddress'],[1,'']])
Z([3,'address-info'])
Z([[6],[[7],[3,'item']],[3,'can_shipping']])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'phone_inter_code']],[[2,'!=='],[[2,'~'],[[2,'~'],[[6],[[7],[3,'item']],[3,'phone_inter_code']]]],[1,86]]])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'<'],[[6],[[7],[3,'item']],[3,'address_source']],[1,11]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./sub-inner/my-address/my-address.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var aZ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var t1=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,aZ,gg);
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_v()
_(e2,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
if(_oz(z,5,o6,x5,gg)){h9.wxVkey=1
var o0=_mz(z,'view',['bindtouchend',6,'bindtouchmove',1,'bindtouchstart',2,'class',3,'data-index',4,'style',5],[],o6,x5,gg)
var cAB=_mz(z,'view',['bindtap',12,'class',1,'data-can',2,'data-id',3],[],o6,x5,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,16,o6,x5,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(o0,cAB)
_(h9,o0)
}
h9.wxXCkey=1
return f7
}
b3.wxXCkey=2
_2z(z,3,o4,e,s,gg,b3,'item','index','{{item.address_view_id}}')
var lCB=_v()
_(e2,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_v()
_(bGB,xIB)
if(_oz(z,19,eFB,tEB,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
return bGB
}
lCB.wxXCkey=2
_2z(z,17,aDB,e,s,gg,lCB,'item','index','{{item.id}}')
_(aZ,e2)
t1.pop()
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-address/my-address.wxml'] = [$gwx11_XC_1, './sub-inner/my-address/my-address.wxml'];else __wxAppCode__['sub-inner/my-address/my-address.wxml'] = $gwx11_XC_1( './sub-inner/my-address/my-address.wxml' );
	;__wxRoute = "sub-inner/my-address/my-address";__wxRouteBegin = true;__wxAppCurrentFile__="sub-inner/my-address/my-address.js";define("sub-inner/my-address/my-address.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../utils/business/errorInfoReport.js")),n=require("../../utils/business/newOwlErrorManager.js"),i=require("../../actions/addr-edit.js"),s=require("../../adapter/index.js"),d=require("../../api/index.js"),o=d.deleteAddr,c=d.getAddrList,u=require("../../weapp-redux/index.js").connect,p=require("../../pages/base.js"),l=require("../../utils/mix.js"),g=require("./draw-delete.js"),f=s.wxAPI.navigateTo,h=p({pageName:"my-address",data:{isClickManageBtn:!1,changeManageIcon:!0,addresses:[],message:"",scroll:!0,hasUndoneAddr:!1},onPreLoad:function(e){var r=e.type;return c({data:{address_type:void 0===r?1:r}})},onClickDel:function(e){for(var a,n=this,i=e.currentTarget.dataset.id,s=this.data.addresses,d=null,c=s.length-1;c>-1;--c){var u=s[c];if(String(u.address_view_id)===String(i)){d=u;break}}d&&this.confirm({title:"是否删除该地址？",message:"删除之后将无法恢复",ok:(a=t(r().mark((function e(){var t;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o({data:{address_view_id:d.address_view_id}});case 3:return e.next=5,n.refresh();case 5:n.alert({message:"操作成功"}),e.next=12;break;case 8:e.prev=8,e.t0=e.catch(0),t=e.t0.message,n.alert({messag:"操作失败".concat(t)});case 12:case"end":return e.stop()}}),e,null,[[0,8]])}))),function(){return a.apply(this,arguments)}),cancel:function(){}})},edit:function(e){for(var r=this.data,t=r.addresses,a=r.poi_id,n=r.poi_id_str,i=null,s=t.length-1;s>-1;--s){var d=t[s];if(String(d.address_view_id)===String(e)){i=d;break}}if(i){var o=i,c=o.address_name,u=o.address_view_id,p=o.gender,l=o.house_number,g=o.latitude,h=o.longitude,_=o.phone,m=o.recipient_name;this.dispatchAddrEdit({id:u,phone:_,name:m,address:c,house_number:l,gender:1===p?"先生":"女士",latitude:g,longitude:h}),f({url:"/package/addr-add/addr-add?action=edit&addr_id=".concat(e,"&poi_id=").concat(a,"&poi_id_str=").concat(n)})}},onClickModify:function(e){var r=e.currentTarget.dataset.id;this.edit(r)},onClickRefreshPage:function(){this.refresh()},manageAddress:function(){this.setData({isClickManageBtn:!this.data.isClickManageBtn,changeManageIcon:!this.data.changeManageIcon})},refresh:function(){var e=this;return t(r().mark((function t(){var a,n,i,d,o,c,u,p,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.loading(!0),a=e.data,n=a.poi_id,i=a.poi_id_str,d={type:1},n&&(d={type:2,wm_poi_id:n}),i&&(d.poi_id_str=i),r.prev=5,r.next=8,e.onPreLoad(d);case 8:o=r.sent,c=o.address_info_list,u=!!c.filter((function(e){return e.address_source<11})).length,e.pageMetricsHandler&&e.pageMetricsHandler.add({step:"second_step"}),e.metricsFMP({addresses:c,hasUndoneAddr:u},{key:"my-address"},(function(){e.pageMetricsHandler&&e.pageMetricsHandler.end()})),e.error(),r.next=21;break;case 16:r.prev=16,r.t0=r.catch(5),p=r.t0.code,l=r.t0.message,401===p?e.error({message:"您尚未登录哦~",img:"no-net",textOK:"登录",ok:function(){(0,s.Login)({type:2,login_entry:0}),f({url:"/pages/loginV2/login?login_page=3"})}}):e.error({message:"服务器发生异常".concat(l),img:"no-net",textOK:"重试",ok:function(){e.refresh()}});case 21:e.loading(!1);case 22:case"end":return r.stop()}}),t,null,[[5,16]])})))()},onShow:function(){this.refresh(),this.deleteInit("addresses")},onLoad:function(e){var a=this;return t(r().mark((function t(){var i,s,d,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.poi_id,s=void 0===i?"":i,d=e.poi_id_str,o=void 0===d?"":d,r.next=3,a.isShuldAddPhonePrefix();case 3:a.setData({poi_id:s,poi_id_str:o,isShuldAddPhonePrefix:a.isShuldAddPhonePrefix}),a.pageMetricsHandler=a.startMetricsPoint("start_preload"),a.pageMetricsHandler&&a.pageMetricsHandler.add({step:"first_step"}),n.owlErrorManager.append({pageComponent:"my-address",action:"onLoad",extroInfo:{}});case 7:case"end":return r.stop()}}),t)})))()},addAddress:function(){f({url:"/package/addr-add/addr-add?poi_id=".concat(this.data.poi_id,"&poi_id_str=").concat(this.data.poi_id_str)}).catch((function(){a.default.reportErrorInfo("locSelect-addAddress-fail","添加地址页面打开失败")}))}});(0,s.InitPage)(l(h,u(void 0,(function(e){return{dispatchAddrEdit:function(r){return e((0,i.set)(r))}}})),g));
},{isPage:true,isComponent:true,currentFile:'sub-inner/my-address/my-address.js'});require("sub-inner/my-address/my-address.js");