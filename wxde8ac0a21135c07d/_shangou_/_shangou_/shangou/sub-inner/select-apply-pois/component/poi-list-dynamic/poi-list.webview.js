$gwx56_XC_172=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_172 || [];
function gz$gwx56_XC_172_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_172_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_172_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_172_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'poiList']])
Z([[7],[3,'index']])
Z([3,'onClickPoiItem'])
Z([3,'reportPoiView'])
Z([[7],[3,'customInfo']])
Z(z[7])
Z(z[4])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'routeUrl']])
Z([3,'poi-list'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ad_type']],[[2,'!='],[[6],[[7],[3,'item']],[3,'ad_type']],[1,0]]])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
Z([3,'event_id\x3db_ZesFe'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'env']],[1,'qa']],[1,'beta'],[1,'product']])
Z([[7],[3,'adExtra']])
Z([[6],[[7],[3,'item']],[3,'_chargeInfoWithFeExtra']])
Z([3,'event_id\x3db_GcYmX'])
Z([3,'meituan_waimai'])
Z([[6],[[7],[3,'item']],[3,'closed']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'deliveryDistance']])
Z([[6],[[7],[3,'item']],[3,'deliveryFee']])
Z([[6],[[7],[3,'item']],[3,'deliveryTime']])
Z([[6],[[7],[3,'item']],[3,'delivery_type']])
Z([[6],[[7],[3,'item']],[3,'discountList']])
Z([[6],[[7],[3,'item']],[3,'floorPrice']])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'isSpecialDelivery']])
Z([[6],[[7],[3,'item']],[3,'label_info']])
Z([[6],[[7],[3,'item']],[3,'monthlySale']])
Z([[6],[[7],[3,'item']],[3,'originDeliveryFee']])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'poiImage']])
Z([[6],[[7],[3,'item']],[3,'poiName']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'poiListHasUpdate']])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([[2,'?:'],[[6],[[7],[3,'selectedGoods']],[[6],[[7],[3,'item']],[3,'id']]],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'selectedGoods']],[[6],[[7],[3,'item']],[3,'id']]],[1,99]],[1,'99+'],[[2,'+'],[1,''],[[6],[[7],[3,'selectedGoods']],[[6],[[7],[3,'item']],[3,'id']]]]],[1,'']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([[6],[[7],[3,'item']],[3,'statusColor']])
Z([[6],[[7],[3,'item']],[3,'statusDesc']])
Z([[6],[[7],[3,'item']],[3,'tagImage']])
Z([[7],[3,'textWidth']])
Z(z[21])
Z(z[7])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[4])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[10])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[46])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_172_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_172_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_172=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_172=true;
var x=['./shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_172_1()
var eZGD=_n('view')
_rz(z,eZGD,'class',0,e,s,gg)
var b1GD=_v()
_(eZGD,b1GD)
var o2GD=function(o4GD,x3GD,f5GD,gg){
var h7GD=_mz(z,'midas-simple',['bind:clickend',5,'bind:impressionend',1,'data-custom-info',2,'data-customInfo',3,'data-index',4,'data-poi',5,'data-routeurl',6,'groupName',7],[],o4GD,x3GD,gg)
var o8GD=_v()
_(h7GD,o8GD)
if(_oz(z,13,o4GD,x3GD,gg)){o8GD.wxVkey=1
var c9GD=_mz(z,'midas',['adidx',14,'clickExtra',1,'env',2,'extra',3,'feedback',4,'impressionExtra',5,'serverType',6],[],o4GD,x3GD,gg)
var o0GD=_mz(z,'poi-list-item',['closed',21,'customInfo',1,'deliveryDistance',2,'deliveryFee',3,'deliveryTime',4,'deliveryType',5,'discountList',6,'floorPrice',7,'index',8,'isSpecialDelivery',9,'labelInfo',10,'monthlySale',11,'originDeliveryFee',12,'poi',13,'poiImage',14,'poiName',15,'poiId',16,'poiListHasUpdate',17,'products',18,'score',19,'selectedGoodsNum',20,'status',21,'statusColor',22,'statusDesc',23,'tagImage',24,'textWidth',25],[],o4GD,x3GD,gg)
_(c9GD,o0GD)
_(o8GD,c9GD)
}
else{o8GD.wxVkey=2
var lAHD=_mz(z,'poi-list-item',['closed',47,'customInfo',1,'deliveryDistance',2,'deliveryFee',3,'deliveryTime',4,'deliveryType',5,'discountList',6,'floorPrice',7,'index',8,'isSpecialDelivery',9,'labelInfo',10,'monthlySale',11,'originDeliveryFee',12,'poi',13,'poiImage',14,'poiName',15,'poiId',16,'poiListHasUpdate',17,'products',18,'score',19,'selectedGoodsNum',20,'status',21,'statusColor',22,'statusDesc',23,'tagImage',24,'textWidth',25],[],o4GD,x3GD,gg)
_(o8GD,lAHD)
}
o8GD.wxXCkey=1
o8GD.wxXCkey=3
o8GD.wxXCkey=3
_(f5GD,h7GD)
return f5GD
}
b1GD.wxXCkey=4
_2z(z,3,o2GD,e,s,gg,b1GD,'item','index','{{index}}')
_(r,eZGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_172";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_172();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxml'] = [$gwx56_XC_172, './shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxml'];else __wxAppCode__['shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxml'] = $gwx56_XC_172( './shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxss'] = setCssToHead([".",[1],"container{background:#fff;height:auto;width:100%}\n",],undefined,{path:"./shangou/sub-inner/select-apply-pois/component/poi-list-dynamic/poi-list.wxss"});
}