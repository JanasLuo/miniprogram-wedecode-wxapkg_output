$gwx66_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_27 || [];
function gz$gwx66_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-content'])
Z([[7],[3,'error']])
Z([3,'loadData'])
Z([[7],[3,'loading']])
Z([3,'divider-style'])
Z([3,'scroll-container-style'])
Z([1,true])
Z([3,'bill-content-bg-style'])
Z([3,'https://p0.meituan.net/travelcube/c564f614c456bc83812025135e6b8d2a1685.png'])
Z([3,'bill-content-container-style'])
Z([3,'poi-logo-container-style'])
Z([3,'poi-logo-style'])
Z([[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'poi_info']],[3,'icon']],[1,'https://p1.meituan.net/travelcube/481ab4c329ba48533f518a5fcad77f9d13407.png']])
Z([a,[3,'poi-name-style '],[[2,'?:'],[[7],[3,'isWX']],[1,'text-ellipsis-one-wx'],[1,'text-ellipsis-one']]])
Z([a,[[6],[[6],[[7],[3,'data']],[3,'poi_info']],[3,'name']]])
Z([a,[3,'total-price-style '],z[13][2]])
Z([a,[3,'***结账单：共支付'],[[6],[[7],[3,'data']],[3,'price']],[3,'元***']])
Z([a,[3,'bill-tip-style '],z[13][2]])
Z([3,'袋鼠君已帮你计算好配送费和活动优惠咯~'])
Z([3,'bill-list-style'])
Z([[6],[[7],[3,'data']],[3,'shopping_list']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'product_list']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'user_info']])
Z([3,'wm-slogan-bg-style'])
Z([3,'wm-slogan-image-style'])
Z([3,'https://p1.meituan.net/travelcube/f12d426ca3af11e79a405cc9a6c30dfc4880.png'])
Z([[2,'?:'],[[7],[3,'isWX']],[1,'space-style-wx'],[1,'space-style']])
Z([[7],[3,'isWX']])
Z([3,'share-channel-container-style'])
Z([3,'onClickShareFriends'])
Z([3,'share-wx-friends'])
Z([3,'share'])
Z([3,'true'])
Z([3,'border:0'])
Z([3,'share-wx-icon'])
Z([3,'https://p0.meituan.net/travelcube/d3aad80d35394f50d51c6a3d1b8803f32408.png'])
Z([3,'share-wx-text'])
Z([3,'微信好友'])
Z(z[30])
Z(z[32])
Z(z[31])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z([3,'share-wx-circle'])
Z([3,'onClickShareCircle'])
Z(z[36])
Z([3,'https://p0.meituan.net/travelcube/9545057d48620c5b0e7c2a35678c8cdd2492.png'])
Z(z[38])
Z([3,'朋友圈'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_27=true;
var x=['./waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_27_1()
var oPBB=_n('view')
_rz(z,oPBB,'class',0,e,s,gg)
var fQBB=_v()
_(oPBB,fQBB)
if(_oz(z,1,e,s,gg)){fQBB.wxVkey=1
var cRBB=_n('bill-error')
_rz(z,cRBB,'bind:reLoadData',2,e,s,gg)
_(fQBB,cRBB)
}
else if(_oz(z,3,e,s,gg)){fQBB.wxVkey=2
var hSBB=_n('loading-view')
_(fQBB,hSBB)
}
else{fQBB.wxVkey=3
var cUBB=_n('view')
_rz(z,cUBB,'class',4,e,s,gg)
_(fQBB,cUBB)
var oVBB=_mz(z,'scroll-view',['class',5,'scrollY',1],[],e,s,gg)
var lWBB=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oVBB,lWBB)
var aXBB=_n('view')
_rz(z,aXBB,'class',9,e,s,gg)
var tYBB=_n('view')
_rz(z,tYBB,'class',10,e,s,gg)
var eZBB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(tYBB,eZBB)
_(aXBB,tYBB)
var b1BB=_n('text')
_rz(z,b1BB,'class',13,e,s,gg)
var o2BB=_oz(z,14,e,s,gg)
_(b1BB,o2BB)
_(aXBB,b1BB)
var x3BB=_n('text')
_rz(z,x3BB,'class',15,e,s,gg)
var o4BB=_oz(z,16,e,s,gg)
_(x3BB,o4BB)
_(aXBB,x3BB)
var f5BB=_n('text')
_rz(z,f5BB,'class',17,e,s,gg)
var c6BB=_oz(z,18,e,s,gg)
_(f5BB,c6BB)
_(aXBB,f5BB)
_(oVBB,aXBB)
var h7BB=_n('view')
_rz(z,h7BB,'class',19,e,s,gg)
var o8BB=_v()
_(h7BB,o8BB)
var c9BB=function(lACB,o0BB,aBCB,gg){
var eDCB=_mz(z,'bill-item',['productList',22,'shoppingInfo',1,'userInfo',2],[],lACB,o0BB,gg)
_(aBCB,eDCB)
return aBCB
}
o8BB.wxXCkey=4
_2z(z,20,c9BB,e,s,gg,o8BB,'item','index','{{index}}')
_(oVBB,h7BB)
var bECB=_n('view')
_rz(z,bECB,'class',25,e,s,gg)
var oFCB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(bECB,oFCB)
_(oVBB,bECB)
var xGCB=_n('view')
_rz(z,xGCB,'class',28,e,s,gg)
_(oVBB,xGCB)
_(fQBB,oVBB)
var oTBB=_v()
_(fQBB,oTBB)
if(_oz(z,29,e,s,gg)){oTBB.wxVkey=1
var oHCB=_n('view')
_rz(z,oHCB,'class',30,e,s,gg)
var fICB=_mz(z,'button',['bindtap',31,'class',1,'openType',2,'plain',3,'style',4],[],e,s,gg)
var cJCB=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(fICB,cJCB)
var hKCB=_n('text')
_rz(z,hKCB,'class',38,e,s,gg)
var oLCB=_oz(z,39,e,s,gg)
_(hKCB,oLCB)
_(fICB,hKCB)
_(oHCB,fICB)
_(oTBB,oHCB)
}
else{oTBB.wxVkey=2
var cMCB=_n('view')
_rz(z,cMCB,'class',40,e,s,gg)
var oNCB=_n('view')
_rz(z,oNCB,'class',41,e,s,gg)
var lOCB=_mz(z,'image',['bindtap',42,'class',1,'src',2],[],e,s,gg)
_(oNCB,lOCB)
var aPCB=_n('text')
_rz(z,aPCB,'class',45,e,s,gg)
var tQCB=_oz(z,46,e,s,gg)
_(aPCB,tQCB)
_(oNCB,aPCB)
_(cMCB,oNCB)
var eRCB=_n('view')
_rz(z,eRCB,'class',47,e,s,gg)
var bSCB=_mz(z,'image',['bindtap',48,'class',1,'src',2],[],e,s,gg)
_(eRCB,bSCB)
var oTCB=_n('text')
_rz(z,oTCB,'class',51,e,s,gg)
var xUCB=_oz(z,52,e,s,gg)
_(oTCB,xUCB)
_(eRCB,oTCB)
_(cMCB,eRCB)
_(oTBB,cMCB)
}
oTBB.wxXCkey=1
oTBB.wxXCkey=3
oTBB.wxXCkey=3
}
fQBB.wxXCkey=1
fQBB.wxXCkey=3
fQBB.wxXCkey=3
fQBB.wxXCkey=3
_(r,oPBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'] = [$gwx66_XC_27, './waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'] = $gwx66_XC_27( './waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxss'] = setCssToHead([[2,"./waimai-mt-sub-1/app.wxss"],".",[1],"page-content,wx-html{background-color:#f4f4f4}\n.",[1],"page-content{align-items:\x22center\x22;display:flex;flex-direction:column;min-height:100vh}\n.",[1],"divider-style{align-self:\x22stretch\x22;background-color:#f4f4f4;height:",[0,1],"}\n.",[1],"bill-content-bg-style{height:",[0,302],";margin-top:",[0,110],";width:100%}\n.",[1],"scroll-container-style{max-height:100vh;padding:0 ",[0,20],";position:relative}\n.",[1],"bill-content-container-style,.",[1],"scroll-container-style{box-sizing:border-box;display:flex;flex-direction:column}\n.",[1],"bill-content-container-style{align-items:center;padding:",[0,0]," ",[0,40],";position:absolute;top:",[0,20],";width:100%}\n.",[1],"poi-logo-container-style{align-items:center;align-self:center;background-color:#fff;border-radius:",[0,100],";display:flex;flex-direction:row;height:",[0,180],";justify-content:center;width:",[0,180],"}\n.",[1],"poi-logo-style{border-radius:",[0,100],";height:",[0,140],";overflow:hidden;width:",[0,140],"}\n.",[1],"text-ellipsis-one{-webkit-box-orient:vertical;-webkit-line-clamp:1;overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"text-ellipsis-one-wx{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"poi-name-style{font-size:",[0,32],"}\n.",[1],"poi-name-style,.",[1],"total-price-style{color:#333;margin-top:",[0,10],";text-align:center;width:100%}\n.",[1],"total-price-style{font-size:",[0,36],";font-weight:700}\n.",[1],"bill-tip-style{color:#666;font-size:",[0,24],";margin-top:",[0,10],";text-align:center;width:100%}\n.",[1],"bill-list-style{margin-top:",[0,-20],";padding-bottom:",[0,20],";padding-left:",[0,20],";padding-right:",[0,20],"}\n.",[1],"bill-list-style,.",[1],"wm-slogan-bg-style{background-color:#fff;display:flex;flex-direction:column}\n.",[1],"wm-slogan-bg-style{align-items:center;height:",[0,180],"}\n.",[1],"wm-slogan-image-style{align-self:center;height:",[0,77],";margin-bottom:",[0,52],";margin-top:",[0,52],";width:",[0,198],"}\n.",[1],"space-style{display:flex;height:",[0,360],"}\n.",[1],"space-style-wx{display:flex;height:",[0,200],"}\n.",[1],"share-channel-container-style{align-items:center;align-self:\x22stretch\x22;background-color:#fff;border-top:",[0,1]," solid #f4f4f4;bottom:",[0,0],";display:flex;flex-direction:\x22row\x22;height:",[0,200],";justify-content:center;position:fixed;width:100%}\n.",[1],"share-wx-circle,.",[1],"share-wx-friends{align-items:center;display:flex;flex-direction:column;width:35%}\n.",[1],"share-wx-icon{height:",[0,80],";width:",[0,80],"}\n.",[1],"share-wx-text{color:#666;font-size:",[0,24],";margin-top:",[0,10],";text-align:center;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxss:1:3765)",{path:"./waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxss"});
}