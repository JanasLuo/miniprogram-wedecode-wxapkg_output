$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-item'])
Z([a,[3,'background:'],[[7],[3,'imagePath']],[3,'statics/coupon_home_itemBg.png']])
Z([3,'coupon-info-left'])
Z([3,'coupon-header'])
Z([3,'coupon-header-brand-logo'])
Z([[6],[[7],[3,'couponItem']],[3,'shop_logo']])
Z([3,'coupon-header-brand-name'])
Z([a,[[6],[[7],[3,'couponItem']],[3,'shop_name']]])
Z([3,'coupon-info'])
Z([3,'coupon-logo'])
Z([[6],[[7],[3,'couponItem']],[3,'coupon_logo']])
Z([3,'using-range'])
Z([3,'全场用券'])
Z([3,'full-reduction'])
Z([a,[3,'满'],[[2,'/'],[[6],[[7],[3,'couponItem']],[3,'transaction_minimum']],[1,100]],[3,'元减'],[[2,'/'],[[6],[[7],[3,'couponItem']],[3,'coupon_value']],[1,100]]])
Z([3,'coupon-info-right'])
Z([a,[3,'coupon-name '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'couponItem']],[3,'im_type']],[1,2]],[1,'fontsize38'],[1,'']]])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'couponItem']],[3,'im_type']],[1,1]],[[6],[[7],[3,'couponItem']],[3,'coupon_name']],[[2,'+'],[[2,'/'],[[6],[[7],[3,'couponItem']],[3,'coupon_value']],[1,100]],[1,'元']]]])
Z([[2,'=='],[[6],[[7],[3,'couponItem']],[3,'im_type']],[1,2]])
Z([3,'coupon-threshold'])
Z([a,z[14][1],z[14][2],[3,'元可用']])
Z([[2,'==='],[[6],[[7],[3,'couponItem']],[3,'ustatus']],[1,0]])
Z([3,'receive-btn'])
Z([3,'领取'])
Z([3,'sendCouponCallback'])
Z([[4],[[5],[[5],[[6],[[7],[3,'couponItem']],[3,'sign']]],[[6],[[7],[3,'couponItem']],[3,'merchant']]]])
Z([[4],[[5],[[7],[3,'couponItem']]]])
Z([3,'bindGoCouponDetail'])
Z([3,'coupon-info-right-w'])
Z([[7],[3,'couponItem']])
Z([3,'立即使用'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'couponItem']],[3,'ustatus']],[1,1]],[[7],[3,'imagePath']]])
Z([3,'received-icon'])
Z([a,z[1][2],[3,'statics/components_received_icon.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./wxcomponents/send-coupon-vcy/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var fGF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hIF=_n('view')
_rz(z,hIF,'class',2,e,s,gg)
var oJF=_n('view')
_rz(z,oJF,'class',3,e,s,gg)
var cKF=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oJF,cKF)
var oLF=_n('view')
_rz(z,oLF,'class',6,e,s,gg)
var lMF=_oz(z,7,e,s,gg)
_(oLF,lMF)
_(oJF,oLF)
_(hIF,oJF)
var aNF=_n('view')
_rz(z,aNF,'class',8,e,s,gg)
var tOF=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(aNF,tOF)
var ePF=_n('view')
var bQF=_n('view')
_rz(z,bQF,'class',11,e,s,gg)
var oRF=_oz(z,12,e,s,gg)
_(bQF,oRF)
_(ePF,bQF)
var xSF=_n('view')
_rz(z,xSF,'class',13,e,s,gg)
var oTF=_oz(z,14,e,s,gg)
_(xSF,oTF)
_(ePF,xSF)
_(aNF,ePF)
_(hIF,aNF)
_(fGF,hIF)
var fUF=_n('view')
_rz(z,fUF,'class',15,e,s,gg)
var oXF=_n('view')
_rz(z,oXF,'class',16,e,s,gg)
var cYF=_oz(z,17,e,s,gg)
_(oXF,cYF)
_(fUF,oXF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,18,e,s,gg)){cVF.wxVkey=1
var oZF=_n('view')
_rz(z,oZF,'class',19,e,s,gg)
var l1F=_oz(z,20,e,s,gg)
_(oZF,l1F)
_(cVF,oZF)
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,21,e,s,gg)){hWF.wxVkey=1
var a2F=_n('view')
_rz(z,a2F,'class',22,e,s,gg)
var t3F=_oz(z,23,e,s,gg)
_(a2F,t3F)
var e4F=_mz(z,'send-coupon',['bind:sendCouponCallback',24,'signInfo',1,'stocks',2],[],e,s,gg)
_(a2F,e4F)
_(hWF,a2F)
}
else{hWF.wxVkey=2
var b5F=_mz(z,'view',['bindtap',27,'class',1,'data-info',2],[],e,s,gg)
var o6F=_oz(z,30,e,s,gg)
_(b5F,o6F)
_(hWF,b5F)
}
cVF.wxXCkey=1
hWF.wxXCkey=1
hWF.wxXCkey=3
_(fGF,fUF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,31,e,s,gg)){cHF.wxVkey=1
var x7F=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(cHF,x7F)
}
cHF.wxXCkey=1
_(r,fGF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['wxcomponents/send-coupon-vcy/coupon-item/index.wxml'] = [$gwx_XC_10, './wxcomponents/send-coupon-vcy/coupon-item/index.wxml'];else __wxAppCode__['wxcomponents/send-coupon-vcy/coupon-item/index.wxml'] = $gwx_XC_10( './wxcomponents/send-coupon-vcy/coupon-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['wxcomponents/send-coupon-vcy/coupon-item/index.wxss'] = setCssToHead([".",[1],"fontsize38{font-size:",[0,36],"!important}\n.",[1],"coupon-item{background:#fff;background-size:100% 100%;border-radius:",[0,8],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,246],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,30],";position:relative}\n.",[1],"coupon-info-left{-webkit-flex:1;flex:1;padding:",[0,20],"}\n.",[1],"coupon-header{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;padding-bottom:",[0,30],"}\n.",[1],"coupon-header-brand-logo{background:#ccc;background-color:#f4f4f4;height:",[0,40],";margin-right:",[0,10],";width:",[0,40],"}\n.",[1],"coupon-header-brand-name{color:#7f7f7f;font-size:",[0,24],";font-weight:400;line-height:",[0,24],"}\n.",[1],"coupon-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"coupon-logo{background-color:#f4f4f4;border-radius:",[0,8],";height:",[0,126],";margin-right:",[0,30],";width:",[0,126],"}\n.",[1],"using-range{color:#404040;font-size:",[0,28],";font-weight:700;line-height:",[0,28],"}\n.",[1],"full-reduction{color:#7f7f7f;font-size:",[0,22],";font-weight:400;line-height:",[0,22],";margin-top:",[0,20],";word-break:keep-all}\n.",[1],"coupon-info-right{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,40],";padding-top:",[0,50],";text-align:center;width:",[0,248],"}\n.",[1],"coupon-name{color:#cc463d;font-size:",[0,32],";font-weight:700;line-height:",[0,40],";width:",[0,192],"}\n.",[1],"coupon-threshold{color:#7f7f7f;font-size:",[0,24],";font-weight:400;line-height:",[0,34],"}\n.",[1],"coupon-info-right-w{background:#f2fcf7;border:",[0,2]," solid #2ba064;border-radius:",[0,8],";color:#2ba064;position:relative;text-align:center;z-index:1}\n.",[1],"coupon-info-right-w,.",[1],"receive-btn{font-size:",[0,24],";font-weight:700;height:",[0,52],";line-height:",[0,52],";margin-top:",[0,12],";width:",[0,174],"}\n.",[1],"receive-btn{background:#2ba064;border-radius:",[0,8],";color:#fff}\n.",[1],"received-icon{bottom:0;height:",[0,84],";position:absolute;right:0;width:",[0,100],"}\n",],undefined,{path:"./wxcomponents/send-coupon-vcy/coupon-item/index.wxss"});
}