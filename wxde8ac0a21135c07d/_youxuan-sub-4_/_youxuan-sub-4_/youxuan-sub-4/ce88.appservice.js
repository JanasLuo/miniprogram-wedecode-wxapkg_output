$gwx39_XC_105=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_105 || [];
function gz$gwx39_XC_105_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_105_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_105_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_105_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'searchList'])
Z([[2,'!'],[[7],[3,'showSearchList']]])
Z([a,[3,'top: '],[[7],[3,'topOfFixed']],[3,'rpx;z-index: 100;']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'!'],[[7],[3,'canSearchBarDeliveryAddressList']]],[[2,'<='],[[6],[[7],[3,'canSearchBarDeliveryAddressList']],[3,'length']],[1,0]]],[[2,'<='],[[6],[[7],[3,'notSearchBarDeliveryAddressList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'showCityListView']]]])
Z([3,'dataList'])
Z([1,true])
Z([3,'address'])
Z([[7],[3,'canSearchBarDeliveryAddressList']])
Z([3,'index'])
Z([3,'changeAddressByCanSearchBarDeliver'])
Z([a,[3,'item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'canSearchBarDeliveryAddressList']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'onMvReport'])
Z([1,1])
Z(z[11])
Z([3,'https://p0.meituan.net/mpe/4bf3590d9125310b62a3aed9ed69ae01862.png'])
Z([[9],[[8],'width',[1,'28rpx']],[[8],'height',[1,'28rpx']]])
Z([3,'right-area'])
Z([[6],[[7],[3,'address']],[3,'distanceText']])
Z([3,'http://p0.meituan.net/scarlett/4ac6cd5e625e751cf6048b2ca0c7051d245.png'])
Z([[9],[[8],'width',[1,'20rpx']],[[8],'height',[1,'20rpx']]])
Z([[2,'&&'],[[7],[3,'notSearchBarDeliveryAddressList']],[[6],[[7],[3,'notSearchBarDeliveryAddressList']],[3,'length']]])
Z(z[6])
Z([[7],[3,'notSearchBarDeliveryAddressList']])
Z(z[8])
Z([3,'changeAddressByNoCanSearchBarDeliver'])
Z([3,'item'])
Z(z[11])
Z(z[12])
Z([1,0])
Z(z[11])
Z(z[15])
Z(z[16])
Z(z[17])
Z([3,'opacity: 0.3;'])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'notSearchBarDeliveryAddressList']],[[2,'==='],[[6],[[7],[3,'notSearchBarDeliveryAddressList']],[3,'length']],[1,0]]],[[7],[3,'canSearchBarDeliveryAddressList']]],[[2,'==='],[[6],[[7],[3,'canSearchBarDeliveryAddressList']],[3,'length']],[1,0]]])
Z([[2,'||'],[[6],[[7],[3,'address']],[3,'errorCode']],[1,'']])
Z([3,'暂无搜索结果'])
Z([3,'CITY'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_105_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_105_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_105=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_105=true;
var x=['./youxuan-sub-4/ce88.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_105_1()
var tQJB=_mz(z,'view',['class',0,'hidden',1,'style',1],[],e,s,gg)
var eRJB=_v()
_(tQJB,eRJB)
if(_oz(z,3,e,s,gg)){eRJB.wxVkey=1
}
var bSJB=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var oVJB=_v()
_(bSJB,oVJB)
var fWJB=function(hYJB,cXJB,oZJB,gg){
var o2JB=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],hYJB,cXJB,gg)
var l3JB=_mz(z,'gfdd',['noData',-1,'bind:mvReport',12,'data-address-type',1,'data-index',2],[],hYJB,cXJB,gg)
var a4JB=_mz(z,'aebi',['src',15,'webpConf',1],[],hYJB,cXJB,gg)
_(l3JB,a4JB)
_(o2JB,l3JB)
var t5JB=_n('view')
_rz(z,t5JB,'class',17,hYJB,cXJB,gg)
var e6JB=_v()
_(t5JB,e6JB)
if(_oz(z,18,hYJB,cXJB,gg)){e6JB.wxVkey=1
}
var b7JB=_mz(z,'aebi',['src',19,'webpConf',1],[],hYJB,cXJB,gg)
_(t5JB,b7JB)
e6JB.wxXCkey=1
_(o2JB,t5JB)
_(oZJB,o2JB)
return oZJB
}
oVJB.wxXCkey=4
_2z(z,7,fWJB,e,s,gg,oVJB,'address','index','index')
var oTJB=_v()
_(bSJB,oTJB)
if(_oz(z,21,e,s,gg)){oTJB.wxVkey=1
}
var o8JB=_v()
_(bSJB,o8JB)
var x9JB=function(fAKB,o0JB,cBKB,gg){
var oDKB=_mz(z,'view',['bindtap',25,'class',1,'data-index',2],[],fAKB,o0JB,gg)
var cEKB=_mz(z,'gfdd',['noData',-1,'bind:mvReport',28,'data-address-type',1,'data-index',2],[],fAKB,o0JB,gg)
var oFKB=_mz(z,'aebi',['src',31,'webpConf',1],[],fAKB,o0JB,gg)
_(cEKB,oFKB)
_(oDKB,cEKB)
var lGKB=_mz(z,'view',['class',33,'style',1],[],fAKB,o0JB,gg)
var aHKB=_v()
_(lGKB,aHKB)
if(_oz(z,35,fAKB,o0JB,gg)){aHKB.wxVkey=1
}
var tIKB=_mz(z,'aebi',['src',36,'webpConf',1],[],fAKB,o0JB,gg)
_(lGKB,tIKB)
aHKB.wxXCkey=1
_(oDKB,lGKB)
_(cBKB,oDKB)
return cBKB
}
o8JB.wxXCkey=4
_2z(z,23,x9JB,e,s,gg,o8JB,'address','index','index')
var xUJB=_v()
_(bSJB,xUJB)
if(_oz(z,38,e,s,gg)){xUJB.wxVkey=1
var eJKB=_mz(z,'dcff',['errorCode',39,'tips',1,'type',2],[],e,s,gg)
_(xUJB,eJKB)
}
oTJB.wxXCkey=1
xUJB.wxXCkey=1
xUJB.wxXCkey=3
_(tQJB,bSJB)
eRJB.wxXCkey=1
_(r,tQJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_105";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_105();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/ce88.wxml'] = [$gwx39_XC_105, './youxuan-sub-4/ce88.wxml'];else __wxAppCode__['youxuan-sub-4/ce88.wxml'] = $gwx39_XC_105( './youxuan-sub-4/ce88.wxml' );
	;__wxRoute = "youxuan-sub-4/ce88";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/ce88.js";define("youxuan-sub-4/ce88.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,a=require("./_api.js").qw.Component,s=e().yx_req("./b8a1.js")(a),t=e();s({properties:{showSearchList:{type:Boolean,value:!1},canSearchBarDeliveryAddressList:{type:Array,value:[]},notSearchBarDeliveryAddressList:{type:Array,value:[]},abSearchBarStrategyMap:{type:Object,value:{}},addressList:{type:Array,value:[]},topOfFixed:{type:String,value:100}},data:{},methods:{onMvReport:function(e){var a=e.currentTarget.dataset,s=a.index,r=a.addressType;t.$lxLog.mv("b_youxuan_sp4hfxj6_mv",{index_id:s}),t.$lxLog.mv("b_youxuan_mhfdbhj2_mv",{address_type:r})},changeAddressByCanSearchBarDeliver:function(e){var a=parseInt(e.currentTarget.dataset.index,10)||0,s=this.data.canSearchBarDeliveryAddressList[a],r=s.name,d=s.latitude,i=s.longitude,n=s.canDelivery,g=s.deliveryMsg,o=s.address;t.$lxLog.mc("b_youxuan_sp4hfxj6_mc",{index_id:a}),!n&&g&&g.length?t.page(-1).toast({message:g}):(t.$lxLog.mc("b_youxuan_mhfdbhj2_mc",{address_type:1}),this.triggerEvent("changeAddress",{longitude:i,latitude:d,address:r,addressLoc:o,_index:a}))},changeAddressByNoCanSearchBarDeliver:function(){t.$lxLog.mc("b_youxuan_mhfdbhj2_mc",{address_type:0}),t.page(-1).toast({message:"该地址暂未开通业务哦"})},changeAddress:function(e){var a=parseInt(e.currentTarget.dataset.index,10)||0,s=this.data.addressList[a],r=s.isDispatch,d=s.name,i=s.latitude,n=s.longitude,g=s.canDelivery,o=s.deliveryMsg,c=s.address;t.$lxLog.mc("b_youxuan_sp4hfxj6_mc",{index_id:a}),!g&&o&&o.length?t.page(-1).toast({message:o}):r||"selfLifting"===this.data.page?this.triggerEvent("changeAddress",{longitude:n,latitude:i,address:d,addressLoc:c,_index:a}):t.page(-1).toast({message:"该地址暂未开通业务哦"})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/ce88.js'});require("youxuan-sub-4/ce88.js");