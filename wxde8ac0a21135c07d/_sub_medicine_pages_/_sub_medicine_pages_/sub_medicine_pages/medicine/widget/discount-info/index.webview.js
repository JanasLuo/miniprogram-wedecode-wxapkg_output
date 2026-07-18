$gwx63_XC_216=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_216 || [];
function gz$gwx63_XC_216_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container reset-view'])
Z([a,[3,'padding-bottom: '],[[7],[3,'ipxHeight']],[3,'rpx;']])
Z([3,'true'])
Z([3,'height: 100%; display: flex; flex-direction: column;'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[7],[3,'discount_info']]]],[[2,'>'],[[6],[[7],[3,'discount_info']],[3,'length']],[1,0]]])
Z([3,'header'])
Z([[7],[3,'cid']])
Z([[7],[3,'commonLxParams']])
Z([[7],[3,'discount_info']])
Z([1,7])
Z([3,'body'])
Z([3,'padding-bottom: 12rpx;'])
Z([3,'parentIndex'])
Z([3,'couponCategory'])
Z([[2,'||'],[[7],[3,'coupon_category_list']],[[4],[[5]]]])
Z([3,'animate coupon-text'])
Z([a,[[6],[[7],[3,'couponCategory']],[3,'category_name']],[3,' ']])
Z([3,'index'])
Z([[2,'||'],[[6],[[7],[3,'couponCategory']],[3,'coupon_list']],[[4],[[5]]]])
Z([3,'coupon_id'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'coupon_show_type']],[1,4]])
Z([3,'onMemberCellRefresh'])
Z(z[6])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'poiInfo']],[3,'container_template']],[[6],[[6],[[7],[3,'poiInfo']],[3,'container_template']],[3,'type']]],[1,0]])
Z([[7],[3,'index']])
Z([[7],[3,'parentIndex']])
Z([[7],[3,'wm_poi_id']])
Z([[7],[3,'poi_member_grade']])
Z([[7],[3,'poi_id_str']])
Z([[7],[3,'rootTag']])
Z([[7],[3,'item']])
Z([[7],[3,'stid']])
Z([[6],[[7],[3,'item']],[3,'tab_type']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_216_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_216=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_216=true;
var x=['./sub_medicine_pages/medicine/widget/discount-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_216_1()
var oP9D=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fQ9D=_mz(z,'scroll-view',['scrollY',2,'style',1],[],e,s,gg)
var cR9D=_v()
_(fQ9D,cR9D)
if(_oz(z,4,e,s,gg)){cR9D.wxVkey=1
var hS9D=_n('view')
_rz(z,hS9D,'class',5,e,s,gg)
var oT9D=_mz(z,'info-discount-cell',['cid',6,'commonLxParams',1,'info',2,'maxFold',3],[],e,s,gg)
_(hS9D,oT9D)
_(cR9D,hS9D)
}
var cU9D=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var oV9D=_v()
_(cU9D,oV9D)
var lW9D=function(tY9D,aX9D,eZ9D,gg){
var o29D=_n('view')
_rz(z,o29D,'class',15,tY9D,aX9D,gg)
var x39D=_oz(z,16,tY9D,aX9D,gg)
_(o29D,x39D)
_(eZ9D,o29D)
var o49D=_v()
_(eZ9D,o49D)
var f59D=function(h79D,c69D,o89D,gg){
var o09D=_v()
_(o89D,o09D)
if(_oz(z,20,h79D,c69D,gg)){o09D.wxVkey=1
var lA0D=_n('view')
var aB0D=_mz(z,'member-coupon-cell',['bind:refresh',21,'cid',1,'container_type',2,'index',3,'parentIndex',4,'poiId',5,'poiMemberGrade',6,'poi_id_str',7,'rootTag',8,'source',9,'stid',10,'tab_code',11],[],h79D,c69D,gg)
_(lA0D,aB0D)
_(o09D,lA0D)
}
o09D.wxXCkey=1
o09D.wxXCkey=3
return o89D
}
o49D.wxXCkey=4
_2z(z,18,f59D,tY9D,aX9D,gg,o49D,'item','index','coupon_id')
return eZ9D
}
oV9D.wxXCkey=4
_2z(z,14,lW9D,e,s,gg,oV9D,'couponCategory','parentIndex','')
_(fQ9D,cU9D)
cR9D.wxXCkey=1
cR9D.wxXCkey=3
_(oP9D,fQ9D)
_(r,oP9D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_216";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_216();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/widget/discount-info/index.wxml'] = [$gwx63_XC_216, './sub_medicine_pages/medicine/widget/discount-info/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/widget/discount-info/index.wxml'] = $gwx63_XC_216( './sub_medicine_pages/medicine/widget/discount-info/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine_pages/medicine/widget/discount-info/index.wxss'] = setCssToHead([".",[1],"reset-view wx-view,wx-view.",[1],"reset-view{display:flex;flex-direction:column}\n.",[1],"container{background-color:#f9f9f9;box-sizing:border-box;display:flex;overflow:hidden}\n.",[1],"coupon-text{color:#333;font-size:",[0,28],";font-weight:500;margin-bottom:",[0,16],";padding:0 ",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./sub_medicine_pages/medicine/widget/discount-info/index.wxss:1:13)",{path:"./sub_medicine_pages/medicine/widget/discount-info/index.wxss"});
}