$gwx63_XC_195=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_195 || [];
function gz$gwx63_XC_195_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_195_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_195_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_195_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-and-add-area'])
Z([3,'price-area'])
Z([[6],[[7],[3,'item']],[3,'min_price']])
Z([[6],[[7],[3,'item']],[3,'originPriceText']])
Z([[6],[[7],[3,'item']],[3,'showAddBtn']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,0]])
Z([[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'index',[1,0]]],[[8],'poiStatus',[1,1]]],[[8],'count',[[6],[[7],[3,'item']],[3,'cartCount']]]])
Z([3,'product-item'])
Z([3,'disabled-wrapper'])
Z([3,'onClickDisabled'])
Z([3,'add-disabled'])
Z([3,'https://p1.meituan.net/thypharmacist/770165d2bd52f41aa6620510e40c14b0806.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_195_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_195_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_195=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_195=true;
var x=['./sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxml','../../../../../msc-components/biz-component/food-count-unit/template/product-item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_195_1()
var oFUD=_n('view')
_rz(z,oFUD,'class',0,e,s,gg)
var cGUD=_n('view')
var oHUD=_mz(z,'flash-price',['class',1,'price',1,'unit',2],[],e,s,gg)
_(cGUD,oHUD)
_(oFUD,cGUD)
var lIUD=_n('view')
var aJUD=_v()
_(lIUD,aJUD)
if(_oz(z,4,e,s,gg)){aJUD.wxVkey=1
var tKUD=_n('view')
var eLUD=e_[x[0]].i
_ai(eLUD,x[1],e_,x[0],1,198)
var bMUD=_v()
_(tKUD,bMUD)
if(_oz(z,5,e,s,gg)){bMUD.wxVkey=1
var oNUD=_v()
_(bMUD,oNUD)
var xOUD=_oz(z,7,e,s,gg)
var oPUD=_gd(x[0],xOUD,e_,d_)
if(oPUD){
var fQUD=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
oNUD.wxXCkey=3
oPUD(fQUD,fQUD,oNUD,gg)
gg.f=cur_globalf
}
else _w(xOUD,x[0],1,342)
}
else{bMUD.wxVkey=2
var cRUD=_n('view')
_rz(z,cRUD,'class',8,e,s,gg)
var hSUD=_mz(z,'image',['catch:tap',9,'class',1,'src',2],[],e,s,gg)
_(cRUD,hSUD)
_(bMUD,cRUD)
}
bMUD.wxXCkey=1
bMUD.wxXCkey=3
eLUD.pop()
_(aJUD,tKUD)
}
aJUD.wxXCkey=1
aJUD.wxXCkey=3
_(oFUD,lIUD)
_(r,oFUD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_195";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_195();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxml'] = [$gwx63_XC_195, './sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxml'] = $gwx63_XC_195( './sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxss'] = setCssToHead([".",[1],"price-and-add-area{height:",[0,90],";justify-content:space-between;margin-bottom:",[0,-22],";width:100%}\n.",[1],"disabled-wrapper,.",[1],"price-and-add-area,.",[1],"price-area{align-items:center;display:flex}\n.",[1],"disabled-wrapper{height:",[0,90],";justify-content:center;width:",[0,100],"}\n.",[1],"add-disabled{height:",[0,44],";margin-left:",[0,20],";width:",[0,44],"}\n.",[1],"selectbutton{align-items:center;display:flex;flex-direction:row;height:",[0,90],";margin-left:",[0,20],";margin-right:",[0,20],";position:relative;width:",[0,100],"}\n.",[1],"add-food-choose-num{background:#fb4e44;border-radius:",[0,1000],";box-sizing:border-box;color:#fff;font-size:",[0,20],";line-height:",[0,30],";min-width:",[0,30],";padding:0 ",[0,10],";position:absolute;right:",[0,-10],";text-align:center;top:",[0,-10],"}\n.",[1],"add-android{right:",[0,-15],";top:",[0,-15],"}\n.",[1],"add-ios{right:",[0,5],"}\n",],undefined,{path:"./sub_medicine_pages/medicine/sub-packages/marketing/store-using-coupon/components/price-and-add-area/index.wxss"});
}