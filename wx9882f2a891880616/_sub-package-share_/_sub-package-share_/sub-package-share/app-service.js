var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-package-share/pages/share-fission/components/not-self-select-drawer/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index","t-overlay":"../../../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-share/pages/share-fission/components/self-share-drawer/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-share/pages/share-fission/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","loading":"../../../components/loading/index","drawer":"../../../components/drawer/index","appear":"../../../components/appear/index","fish-image":"../../../components/fish-image/index","t-overlay":"../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/overlay/overlay","self-share-drawer":"./components/self-share-drawer/index","not-self-select-drawer":"./components/not-self-select-drawer/index","scan-qrcode-pop":"./components/scan-qrcode-pop/index","cell":"plugin://wx4d2deeab3aed6e5a/cell"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx10();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-share/mor.i.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";
},{isPage:false,isComponent:false,currentFile:'sub-package-share/mor.i.js'});$gwx10_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_0 || [];
function gz$gwx10_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCloseAoiDrawer'])
Z([3,'comp-select-drawer'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_0=true;
var x=['./sub-package-share/pages/share-fission/components/not-self-select-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_0_1()
var oB=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var xC=_n('appear')
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-share/pages/share-fission/components/not-self-select-drawer/index.wxml'] = [$gwx10_XC_0, './sub-package-share/pages/share-fission/components/not-self-select-drawer/index.wxml'];else __wxAppCode__['sub-package-share/pages/share-fission/components/not-self-select-drawer/index.wxml'] = $gwx10_XC_0( './sub-package-share/pages/share-fission/components/not-self-select-drawer/index.wxml' );
	;__wxRoute = "sub-package-share/pages/share-fission/components/not-self-select-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-share/pages/share-fission/components/not-self-select-drawer/index.js";define("sub-package-share/pages/share-fission/components/not-self-select-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8350],{"H3/y":function(){Component({properties:{groupList:{type:Array,value:[]},visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(o){this.setData({show:o})}},methods:{onChooseGroup:function(o){this.triggerEvent("onGroupChange",o.currentTarget.dataset)},onClose:function(){this.setData({show:!1})}}})}},function(o){o(o.s="H3/y")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-share/pages/share-fission/components/not-self-select-drawer/index.js'});require("sub-package-share/pages/share-fission/components/not-self-select-drawer/index.js");$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([3,'scan-qrcode-pop'])
Z([1,500])
Z([[7],[3,'show']])
Z([3,'handleAppear'])
Z([3,'container'])
Z([3,'bcg-container'])
Z([3,'pop-bcg'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN011YdD8v1OSwJxQ4RZ4_!!6000000001705-2-tps-933-1188.png'])
Z([3,'qrcode'])
Z(z[8])
Z([[7],[3,'groupUrl']])
Z([3,'avatar'])
Z([3,'border-radius: 48rpx'])
Z(z[8])
Z([[7],[3,'sharerAvatar']])
Z([3,'buttons-container'])
Z([[7],[3,'textLink']])
Z([3,'onSaveImage'])
Z([3,'button'])
Z(z[8])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN012AeOPa1ia4o1pGLoc_!!6000000004428-2-tps-150-207.png'])
Z([3,'margin-top: 12rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var fE=_mz(z,'t-overlay',['bindtap',0,'class',1,'duration',1,'visible',2],[],e,s,gg)
var cF=_n('appear')
_rz(z,cF,'bind:appear',4,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_mz(z,'fish-image',['class',7,'mode',1,'src',2],[],e,s,gg)
_(oH,cI)
var oJ=_mz(z,'fish-image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(oH,oJ)
var lK=_mz(z,'fish-image',['class',13,'customStyle',1,'mode',2,'src',3],[],e,s,gg)
_(oH,lK)
_(hG,oH)
var aL=_n('view')
_rz(z,aL,'class',17,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,18,e,s,gg)){tM.wxVkey=1
}
var eN=_mz(z,'fish-image',['catch:tap',19,'class',1,'mode',2,'src',3,'style',4],[],e,s,gg)
_(aL,eN)
tM.wxXCkey=1
_(hG,aL)
_(cF,hG)
_(fE,cF)
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.wxml'] = [$gwx10_XC_1, './sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.wxml'];else __wxAppCode__['sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.wxml'] = $gwx10_XC_1( './sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.wxml' );
	;__wxRoute = "sub-package-share/pages/share-fission/components/scan-qrcode-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.js";define("sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5903],{zeEf:function(t,e,a){var i=a("BDsD"),n=a("3+UJ");Component({properties:{visible:{type:Boolean,value:!1},shareId:{type:String,value:""},groupUrl:{type:String,value:""},sharerAvatar:{type:String,value:""}},data:{show:!1,tempImageUrl:"",textLink:""},observers:{visible:function(t){this.setData({show:t})},shareId:function(t){var e=this;t&&(0,n.Up)({api:"mtop.taobao.idle.wx.short.share.link",v:"1.0",data:{targetUrl:"/sub-package-share/pages/share-fission/index?shareId="+t}}).then((function(t){e.setData({textLink:t.data.resultUrl})})).catch((function(t){}))}},methods:{handleClose:function(){this.setData({show:!1})},onClipText:function(){(0,n.ki)("/idleFishWechatMiniProgram.sharing.invite_picture_clk",{type:0}),wx.setClipboardData({data:this.data.textLink,success:function(t){(0,n.CF)("复制成功",!0,!1)},fail:function(t){(0,n.CF)("复制失败，请稍候重试",!0,!1)}})},onSaveImage:function(){(0,n.ki)("/idleFishWechatMiniProgram.sharing.invite_picture_clk",{type:1}),this.createImage()},replaceHttpWithHttpsGeneral:function(t){return t.startsWith("http://")?"https://"+t.substring(7):t},createImage:function(){var t=this;wx.showLoading({title:""});var e=["https://gw.alicdn.com/imgextra/i4/O1CN011YdD8v1OSwJxQ4RZ4_!!6000000001705-2-tps-933-1188.png",this.replaceHttpWithHttpsGeneral(this.properties.groupUrl),this.replaceHttpWithHttpsGeneral(this.properties.sharerAvatar)];Promise.all(e.map(this.downloadImage)).then((function(e){t.drawCanvas(e)})).catch((function(t){wx.hideLoading(),(0,n.CF)("保存失败，请稍候重试～",!0,!1)}))},downloadImage:function(t){return new Promise((function(e,a){wx.getImageInfo({src:t,success:function(t){e(t.path)},fail:function(t){a(t)}})}))},drawCanvas:function(t){var e=this;this.createSelectorQuery().select("#myCanvas").fields({node:!0,size:!0}).exec((function(a){return(0,i.mG)(e,void 0,void 0,(function(){var e,s,r,o,c,h;return(0,i.Jh)(this,(function(i){switch(i.label){case 0:return e=a[0].node,s=e.getContext("2d"),r=n.OB.pixelRatio,o=a[0],c=o.width,h=o.height,e.width=c*r,e.height=h*r,s.scale(r,r),this.drawRoundedRect(s,0,0,c,h,8),[4,this.drawImageOnCanvas(e,s,t[0],0,0,311,396)];case 1:return i.sent(),s.save(),this.drawRoundedRect(s,131,63,48,48,24),s.clip(),[4,this.drawImageOnCanvas(e,s,t[2],131,63,48,48)];case 2:return i.sent(),s.restore(),[4,this.drawImageOnCanvas(e,s,t[1],16,316,64,64)];case 3:return i.sent(),wx.canvasToTempFilePath({canvas:e,success:function(t){wx.saveImageToPhotosAlbum({filePath:t.tempFilePath,success:function(t){wx.hideLoading(),(0,n.CF)("保存成功，请到相册中查看",!0,!1)},fail:function(t){wx.hideLoading(),(0,n.CF)("保存失败，请稍后重试",!0,!1)}})},fail:function(t){wx.hideLoading(),(0,n.CF)("保存失败，请稍后重试",!0,!1)}}),[2]}}))}))}))},drawRoundedRect:function(t,e,a,i,n,s){t.beginPath(),t.moveTo(e+s,a),t.arcTo(e+i,a,e+i,a+s,s),t.arcTo(e+i,a+n,e+i-s,a+n,s),t.arcTo(e,a+n,e,a+n-s,s),t.arcTo(e,a,e+s,a,s),t.closePath()},drawImageOnCanvas:function(t,e,a,i,n,s,r){return new Promise((function(o){var c=t.createImage();c.src=a,c.onload=function(){e.drawImage(c,i,n,s,r),o(0)}}))},handleAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.sharing.invite_picture_exp")}}})}},function(t){t.O(0,[9986,2993],(function(){return"zeEf",t(t.s="zeEf")})),t.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.js'});require("sub-package-share/pages/share-fission/components/scan-qrcode-pop/index.js");$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'self-share-drawer'])
Z([[7],[3,'show']])
Z([3,'onAppear'])
Z([3,'container'])
Z(z[0])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01Gf6W9V1rGgWTK7ml6_!!6000000005604-2-tps-72-72.png'])
Z([3,'width: 48rpx; height: 48rpx; position: absolute; top: 32rpx; right: 32rpx;'])
Z(z[6])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01J4mx9Z1DLBqNKPL7u_!!6000000000199-2-tps-1125-264.png'])
Z([3,'width: 470rpx; height: 191rpx; position: absolute; left: 140rpx; top: -92rpx;'])
Z([3,'title'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01833E5f1XJAPOLs6pJ_!!6000000002902-2-tps-842-121.png'])
Z([3,'introduce'])
Z(z[13])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01WhfUPf1ZKevu3yyKU_!!6000000003176-2-tps-1029-471.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./sub-package-share/pages/share-fission/components/self-share-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var oP=_mz(z,'drawer',['bind:hideDrawer',0,'class',1,'visible',1],[],e,s,gg)
var xQ=_n('appear')
_rz(z,xQ,'bind:appear',3,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',4,e,s,gg)
var fS=_mz(z,'fish-image',['bind:tap',5,'mode',1,'src',2,'style',3],[],e,s,gg)
_(oR,fS)
var cT=_mz(z,'fish-image',['mode',9,'src',1,'style',2],[],e,s,gg)
_(oR,cT)
var hU=_mz(z,'fish-image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(oR,hU)
var oV=_mz(z,'fish-image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(oR,oV)
_(xQ,oR)
_(oP,xQ)
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-share/pages/share-fission/components/self-share-drawer/index.wxml'] = [$gwx10_XC_2, './sub-package-share/pages/share-fission/components/self-share-drawer/index.wxml'];else __wxAppCode__['sub-package-share/pages/share-fission/components/self-share-drawer/index.wxml'] = $gwx10_XC_2( './sub-package-share/pages/share-fission/components/self-share-drawer/index.wxml' );
	;__wxRoute = "sub-package-share/pages/share-fission/components/self-share-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-share/pages/share-fission/components/self-share-drawer/index.js";define("sub-package-share/pages/share-fission/components/self-share-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8068],{S8ys:function(i,e,o){var s=o("3+UJ");Component({properties:{visible:{type:Boolean,value:!1}},data:{show:!1},observers:{visible:function(i){this.setData({show:i})}},methods:{onClose:function(){this.setData({show:!1})},onAppear:function(){(0,s.Ko)("/idleFishWechatMiniProgram.sharing.guide_share_exp")},onMainButtonTap:function(){(0,s.ki)("/idleFishWechatMiniProgram.sharing.guide_share_clk")}}})}},function(i){i.O(0,[9986,2993],(function(){return"S8ys",i(i.s="S8ys")})),i.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-share/pages/share-fission/components/self-share-drawer/index.js'});require("sub-package-share/pages/share-fission/components/self-share-drawer/index.js");$gwx10_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_3 || [];
function gz$gwx10_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-share-fission'])
Z([[2,'?:'],[[7],[3,'showNavBar']],[1,'#ff3030'],[1,'']])
Z([3,'onBack'])
Z([1,false])
Z([1,true])
Z(z[4])
Z([3,'share-fission'])
Z([[7],[3,'isLoading']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoading']]],[[7],[3,'isError']]])
Z([3,'err-image'])
Z([3,'widthFix'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01JosmVb27USL6nv8b9_!!6000000007800-2-tps-276-318.png'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isSelf']],[[2,'!'],[[7],[3,'isLoading']]]],[[2,'!'],[[7],[3,'isError']]]])
Z([3,'onScroll'])
Z([3,'scroll-container'])
Z([3,'true'])
Z([3,'banner-container'])
Z([3,'banner-bcg'])
Z([3,'aspectFit'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01l3bOQe1G9ELW1p5z9_!!6000000000579-0-tps-1125-1254.jpg'])
Z([3,'content-container'])
Z([[2,'&&'],[[7],[3,'isLogin']],[[2,'!'],[[7],[3,'statusMsg']]]])
Z([3,'subscrible'])
Z([3,'main-button-container'])
Z([3,'share'])
Z([3,'main-button'])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01mpDMRh1lgtY0a9ZPa_!!6000000004849-2-tps-576-162.png'])
Z([3,'onTapMainButton'])
Z(z[25])
Z(z[26])
Z([[7],[3,'ruleUrl']])
Z([[7],[3,'onRuleTap']])
Z([3,'rule'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01Ar94of2AI2RyUoyG4_!!6000000008179-2-tps-222-60.png'])
Z([3,'invite-bcg'])
Z([3,'position: relative;z-index: 2;margin-top: -60rpx;margin-left: 24rpx;height: 404rpx;width: 702rpx;'])
Z(z[18])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01x4NsE127Xf6v2mRis_!!6000000007807-2-tps-1053-606.png'])
Z([[2,'&&'],[[7],[3,'activityInfo']],[[2,'!'],[[7],[3,'statusMsg']]]])
Z([3,'list-container'])
Z([3,'desc-container'])
Z([3,'onTapDescPop'])
Z(z[33])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01z6Sl0w1xut2KPCxg4_!!6000000006504-2-tps-42-42.png'])
Z([3,'height: 28rpx; width: 28rpx;'])
Z([[7],[3,'showDescPop']])
Z([3,'desc-pop'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01EbTKeb1D9jwNrOVLY_!!6000000000174-2-tps-615-93.png'])
Z([3,'people-container'])
Z([3,'item'])
Z([[6],[[6],[[7],[3,'amountLists']],[[7],[3,'amountType']]],[3,'amountList']])
Z([3,'avatar'])
Z([3,'border-radius: 48rpx'])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z([3,'loadMoreAppear'])
Z([3,'handleClose'])
Z([1,500])
Z([[7],[3,'showSelfBackPop']])
Z([3,'handleBackPopAppear'])
Z([3,'self-pop-container'])
Z([3,'self-pop-image'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01nGHU701VmMQJVSwYz_!!6000000002695-2-tps-822-1143.png'])
Z(z[57])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01JXfg701KxOBbzrBAd_!!6000000001230-2-tps-96-99.png'])
Z([3,'width: 64rpx; height: 64rpx; margin-top: 48rpx;'])
Z([[7],[3,'groupUrl']])
Z([[7],[3,'shareId']])
Z([[7],[3,'sharerAvatar']])
Z([[7],[3,'showScanQRCode']])
Z([[7],[3,'showSelfShareDrawer']])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[52])
Z([3,'border-radius: 144rpx'])
Z(z[33])
Z([[2,'||'],[[7],[3,'sharerAvatar']],[1,'https://gw.alicdn.com/imgextra/i3/O1CN01lhdcuD20ZJDxgcOny_!!6000000006863-0-tps-1125-2436.jpg']])
Z([[2,'!'],[[7],[3,'noPosition']]])
Z(z[20])
Z([[2,'>'],[[6],[[7],[3,'groupList']],[3,'length']],[1,1]])
Z([3,'onTapLeft'])
Z([3,'left-icon-container'])
Z([3,'left-icon'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01k5EdKt1zv0KjLTVLU_!!6000000006775-2-tps-38-66.png'])
Z(z[81])
Z([3,'onTapRight'])
Z([3,'right-icon-container'])
Z([3,'right-icon'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01BmmkLf261lsZEc95w_!!6000000007602-2-tps-36-66.png'])
Z(z[81])
Z([3,'onSelectTap'])
Z([3,'select-icon'])
Z(z[33])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01Xl7Izb1mhBNMObj40_!!6000000004985-2-tps-186-66.png'])
Z([3,'qrCode'])
Z([[6],[[7],[3,'currentGroup']],[3,'qrCodeUrl']])
Z([3,'onJoinTap'])
Z([3,'margin-top: 32rpx;'])
Z([3,'completemessage'])
Z([3,'startmessage'])
Z([3,'点击加入闲置群'])
Z([[6],[[7],[3,'currentGroup']],[3,'buttonUrl']])
Z(z[20])
Z([3,'not-find-bcg'])
Z(z[33])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01YSEdaE1IH8PpXFYks_!!6000000000867-2-tps-291-277.png'])
Z([3,'onOpenSettingTap'])
Z([3,'not-find-button'])
Z(z[33])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01c3s8pQ1uWfFA42IQm_!!6000000006045-2-tps-588-120.png'])
Z([3,'not-self-bcg'])
Z(z[10])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01AbzhTS1Vyj7LRt96g_!!6000000002722-0-tps-1125-2838.jpg'])
Z([3,'onGroupChange'])
Z([[7],[3,'groupList']])
Z([[7],[3,'showSelectDrawer']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_3=true;
var x=['./sub-package-share/pages/share-fission/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_3_1()
var oX=_n('view')
_rz(z,oX,'class',0,e,s,gg)
var aZ=_mz(z,'navbar',['backgroundColor',1,'bind:onBack',1,'hasPlaceholder',2,'haveHandleBackAction',3,'showBackIcon',4,'slotName',5],[],e,s,gg)
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,7,e,s,gg)){lY.wxVkey=1
var t1=_n('loading')
_(lY,t1)
}
else if(_oz(z,8,e,s,gg)){lY.wxVkey=2
var e2=_mz(z,'fish-image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(lY,e2)
}
else if(_oz(z,12,e,s,gg)){lY.wxVkey=3
var b3=_mz(z,'scroll-view',['bindscroll',13,'class',1,'scrollY',2],[],e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',16,e,s,gg)
var f7=_mz(z,'fish-image',['class',17,'mode',1,'src',2],[],e,s,gg)
_(x5,f7)
var c8=_n('view')
_rz(z,c8,'class',20,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,21,e,s,gg)){h9.wxVkey=1
var o0=_mz(z,'button',['bind:tap',22,'class',1,'openType',2],[],e,s,gg)
var cAB=_mz(z,'fish-image',['class',25,'src',1],[],e,s,gg)
_(o0,cAB)
_(h9,o0)
}
else{h9.wxVkey=2
var oBB=_mz(z,'fish-image',['bind:tap',27,'class',1,'src',2],[],e,s,gg)
_(h9,oBB)
}
h9.wxXCkey=1
h9.wxXCkey=3
h9.wxXCkey=3
_(x5,c8)
var o6=_v()
_(x5,o6)
if(_oz(z,30,e,s,gg)){o6.wxVkey=1
var lCB=_mz(z,'fish-image',['bind:tap',31,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o6,lCB)
}
o6.wxXCkey=1
o6.wxXCkey=3
_(b3,x5)
var aDB=_mz(z,'fish-image',['class',35,'customStyle',1,'mode',2,'src',3],[],e,s,gg)
_(b3,aDB)
var o4=_v()
_(b3,o4)
if(_oz(z,39,e,s,gg)){o4.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',40,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',41,e,s,gg)
var oHB=_mz(z,'fish-image',['bind:tap',42,'mode',1,'src',2,'style',3],[],e,s,gg)
_(eFB,oHB)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,46,e,s,gg)){bGB.wxVkey=1
var xIB=_mz(z,'fish-image',['class',47,'src',1],[],e,s,gg)
_(bGB,xIB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
_(tEB,eFB)
var oJB=_n('view')
_rz(z,oJB,'class',49,e,s,gg)
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_mz(z,'fish-image',['class',52,'customStyle',1,'mode',2,'src',3],[],oNB,hMB,gg)
_(cOB,lQB)
return cOB
}
fKB.wxXCkey=4
_2z(z,51,cLB,e,s,gg,fKB,'item','index','')
var aRB=_n('appear')
_rz(z,aRB,'bind:appear',56,e,s,gg)
_(oJB,aRB)
_(tEB,oJB)
_(o4,tEB)
}
var tSB=_mz(z,'t-overlay',['bindtap',57,'duration',1,'visible',2],[],e,s,gg)
var eTB=_n('appear')
_rz(z,eTB,'bind:appear',60,e,s,gg)
var bUB=_n('view')
_rz(z,bUB,'class',61,e,s,gg)
var oVB=_mz(z,'fish-image',['class',62,'src',1],[],e,s,gg)
_(bUB,oVB)
var xWB=_mz(z,'fish-image',['bind:tap',64,'src',1,'style',2],[],e,s,gg)
_(bUB,xWB)
_(eTB,bUB)
_(tSB,eTB)
_(b3,tSB)
var oXB=_mz(z,'scan-qrcode-pop',['groupUrl',67,'shareId',1,'sharerAvatar',2,'visible',3],[],e,s,gg)
_(b3,oXB)
var fYB=_n('self-share-drawer')
_rz(z,fYB,'visible',71,e,s,gg)
_(b3,fYB)
o4.wxXCkey=1
o4.wxXCkey=3
_(lY,b3)
}
else{lY.wxVkey=4
var cZB=_mz(z,'scroll-view',['bindscroll',72,'class',1,'scrollY',2],[],e,s,gg)
var o2B=_mz(z,'fish-image',['class',75,'customStyle',1,'mode',2,'src',3],[],e,s,gg)
_(cZB,o2B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,79,e,s,gg)){h1B.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',80,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,81,e,s,gg)){o4B.wxVkey=1
var t7B=_mz(z,'view',['bind:tap',82,'class',1],[],e,s,gg)
var e8B=_mz(z,'fish-image',['class',84,'src',1],[],e,s,gg)
_(t7B,e8B)
_(o4B,t7B)
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,86,e,s,gg)){l5B.wxVkey=1
var b9B=_mz(z,'view',['bind:tap',87,'class',1],[],e,s,gg)
var o0B=_mz(z,'fish-image',['class',89,'src',1],[],e,s,gg)
_(b9B,o0B)
_(l5B,b9B)
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,91,e,s,gg)){a6B.wxVkey=1
var xAC=_mz(z,'fish-image',['bind:tap',92,'class',1,'mode',2,'src',3],[],e,s,gg)
_(a6B,xAC)
}
var oBC=_mz(z,'fish-image',['class',96,'src',1],[],e,s,gg)
_(c3B,oBC)
var fCC=_mz(z,'view',['bind:tap',98,'style',1],[],e,s,gg)
var cDC=_mz(z,'cell',['bind:completemessage',100,'bind:startmessage',1,'contactText',2,'url',3],[],e,s,gg)
_(fCC,cDC)
_(c3B,fCC)
o4B.wxXCkey=1
o4B.wxXCkey=3
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
a6B.wxXCkey=3
_(h1B,c3B)
}
else{h1B.wxVkey=2
var hEC=_n('view')
_rz(z,hEC,'class',104,e,s,gg)
var oFC=_mz(z,'fish-image',['class',105,'mode',1,'src',2],[],e,s,gg)
_(hEC,oFC)
var cGC=_mz(z,'fish-image',['bind:tap',108,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hEC,cGC)
_(h1B,hEC)
}
var oHC=_mz(z,'fish-image',['class',112,'mode',1,'src',2],[],e,s,gg)
_(cZB,oHC)
var lIC=_mz(z,'not-self-select-drawer',['bind:onGroupChange',115,'groupList',1,'visible',2],[],e,s,gg)
_(cZB,lIC)
h1B.wxXCkey=1
h1B.wxXCkey=3
h1B.wxXCkey=3
_(lY,cZB)
}
lY.wxXCkey=1
lY.wxXCkey=3
lY.wxXCkey=3
lY.wxXCkey=3
lY.wxXCkey=3
_(r,oX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-share/pages/share-fission/index.wxml'] = [$gwx10_XC_3, './sub-package-share/pages/share-fission/index.wxml'];else __wxAppCode__['sub-package-share/pages/share-fission/index.wxml'] = $gwx10_XC_3( './sub-package-share/pages/share-fission/index.wxml' );
	;__wxRoute = "sub-package-share/pages/share-fission/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-share/pages/share-fission/index.js";define("sub-package-share/pages/share-fission/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4278],{lPAI:function(t,a,i){var e,n=i("BDsD"),s=i("Ae/L"),o=i("3+UJ"),r=i("MqF5");!function(t){t[t.ON_THE_WAY=0]="ON_THE_WAY",t[t.READY=1]="READY",t[t.EXPIRED=2]="EXPIRED"}(e||(e={})),Page({shareId:"",openId:"",unionId:"",options:null,scene:"",debounceListPage:function(){},data:{isLoading:!0,isError:!1,showNavBar:!1,isSelf:!0,activityInfo:null,myBenefit:null,shareActivityId:0,showSelfBackPop:!1,showDescPop:!1,showSelfShareDrawer:!1,amountType:e.ON_THE_WAY,amountLists:[{type:e.ON_THE_WAY,totalCount:0,pageSize:10,page:1,amountList:[],hasMore:!0},{type:e.READY,totalCount:0,pageSize:10,page:1,amountList:[],hasMore:!0},{type:e.EXPIRED,totalCount:0,pageSize:10,page:1,amountList:[],hasMore:!0}],currentIndex:0,groupList:[],currentGroup:{},latitude:"",longitude:"",noPosition:!1,showRepeatDrawer:!1,sharerAvatar:"",sharerNick:"",showScanQRCode:!1,shareId:"",groupUrl:"",isLogin:!1,ruleUrl:"",shareCount:0,statusMsg:"",swiperData:["野馬****去,5.0元","治不****,4.0元","To****,5.6元","海風****鯊,3.2元","微笑****,3.8元","fē****-,1.0元","Mr****ang,2.2元","好运****,2.4元","也许****逢,2.4元","一杯****茶,5.8元","大明****嬷,3.6元","咖啡****,5.2元","fa****,4.0元","Me****,5.8元","精彩****竹,6.0元","A****n,7.0元","上班****,2.6元","年华****,1.6元","治不****,4.0元","To****,5.6元","海風****鯊,3.2元","微笑****,3.8元","fē****-,1.0元","Mr****ang,2.2元","好运****,2.4元","也许****逢,2.4元","一杯****茶,5.8元","大明****嬷,3.6元","咖啡****,5.2元","fa****,4.0元","Me****,5.8元","精彩****竹,6.0元","A****n,7.0元","上班****,2.6元","年华****,1.6元"].map((function(t){var a=t.split(",");return a[0]+" 获得"+a[1]+" 邀请您一起参与"}))},onLoad:function(t){var a,i=this,e=t.shareId;this.shareId=e||"";var n=getApp();this.options=t,this.scene=null===(a=n.globalData.launchOptions)||void 0===a?void 0:a.scene;var s=o.EA.$checkUserLogin();this.setData({isLogin:s,shareId:this.shareId}),this.debounceListPage=(0,o.Ds)(this.getPageList,300),o.EA.$getWxOpenIdInfo().then((function(t){i.openId=t.openId||"",i.unionId=t.unionId||"",i.getBannerData()}))},onShow:function(){var t=this,a=o.EA.$checkUserLogin();!this.data.isLogin&&a&&this.setData({isLogin:!0},(function(){t.getBannerData()})),1===this.data.shareCount&&a&&this.setData({showSelfShareDrawer:!0})},getBannerData:function(){var t=this;(0,o.Up)({api:"mtop.taobao.idle.wx.share.fission.page.render",v:"1.0",data:{openId:this.openId,unionId:this.unionId,shareId:this.shareId}}).then((function(a){var i,e;t.setData({activityInfo:a.data.activityInfo,myBenefit:{earnedMoney:(0,o.D6)(null===(i=a.data.myBenefit)||void 0===i?void 0:i.earnedMoney),onArrivalMoney:(0,o.D6)(null===(e=a.data.myBenefit)||void 0===e?void 0:e.onArrivalMoney)},shareActivityId:a.data.shareActivityId,ruleUrl:a.data.ruleUrl,statusMsg:a.data.statusMsg},(function(){t.shareId?a.data.isMaster?t.setData({isSelf:!0,isLoading:!1,isError:!1},(function(){t.data.statusMsg?(0,o.CF)(t.data.statusMsg,!0,!1):t.isSelf(),(0,o.Ko)("/idleFishWechatMiniProgram.sharing.start_sharing_exp"),(0,o._j)({pageName:"share-fission-self"},(0,n.pi)((0,n.pi)({},t.options),{scene:t.scene}))})):(t.notSelf(),(0,o._j)({pageName:"share-fisson-not-self"},(0,n.pi)((0,n.pi)({},t.options),{scene:t.scene}))):t.setData({isSelf:!0,isLoading:!1,isError:!1},(function(){t.data.statusMsg?(0,o.CF)(t.data.statusMsg,!0,!1):t.isSelf(),(0,o.Ko)("/idleFishWechatMiniProgram.sharing.start_sharing_exp"),(0,o._j)({pageName:"share-fission-self"},(0,n.pi)((0,n.pi)({},t.options),{scene:t.scene}))}))}))})).catch((function(a){t.setData({isError:!0,isLoading:!1})}))},getPageList:function(){var t=this;(0,o.Up)({api:"mtop.taobao.idle.wx.share.fission.page.list",v:"1.0",data:{openId:this.openId,unionId:this.unionId,pageNo:this.data.amountLists[this.data.amountType].page,pageSize:10,status:this.data.amountType+1}}).then((function(a){var i;t.setData(((i={})["amountLists["+t.data.amountType+"].amountList"]=(0,n.ev)((0,n.ev)([],t.data.amountLists[t.data.amountType].amountList,!0),a.data.data.map((function(a){return(0,n.pi)((0,n.pi)({},a),{time:(0,s.S)(a.time).format("YYYY-MM-DD HH:mm:ss"),desc:t.getJoinDesc(a.failReason),money:(0,o.D6)(a.money)})})),!0),i["amountLists["+t.data.amountType+"].totalCount"]=a.data.totalCount,i.isLoading=!1,i),(function(){var a;t.setData(((a={})["amountLists["+t.data.amountType+"].hasMore"]=!1,a))}))})).catch((function(a){var i;t.setData(((i={isLoading:!1})["amountLists["+t.data.amountType+"].hasMore"]=!1,i))}))},generateToken:function(){var t=this;(0,o.Up)({api:"mtop.play.share.token.init",v:"1.0",data:{shareActivityId:this.data.shareActivityId}}).then((function(a){t.shareId=a.data.shareId,t.setData({shareId:t.shareId},(function(){t.getSelfQRCode()}))})).catch((function(t){}))},getNotSelfData:function(){this.getNotSelfQRCode()},getNotSelfQRCode:function(){var t=this;(0,o.Up)({api:"mtop.taobao.idle.wx.share.fission.group.qrcode",v:"1.0",data:{openId:this.openId,unionId:this.unionId,latitude:this.data.latitude,longitude:this.data.longitude,pushId:82,token:this.shareId}}).then((function(a){t.setData({currentIndex:0,groupList:a.data.invitationInfos,currentGroup:a.data.shareFissionGroupVO,sharerAvatar:a.data.userAvatar,sharerNick:a.data.userNick,isLoading:!1,isError:!1,isSelf:!1})})).catch((function(a){t.setData({isError:!0,isLoading:!1})}))},getSelfQRCode:function(){var t=this;(0,o.Up)({api:"mtop.taobao.idle.wx.get.beautiful.qrcode",v:"1.0",data:{openId:this.openId,unionId:this.unionId,latitude:this.data.latitude,longitude:this.data.longitude,pushId:82,token:this.shareId,targetUrl:"/sub-package-share/pages/share-fission/index?shareId="+this.shareId}}).then((function(a){t.setData({groupUrl:a.data.qrCodeUrl,sharerAvatar:a.data.avatar,sharerNick:a.data.userNick})})).catch((function(a){t.setData({isError:!1,isLoading:!1})}))},isSelf:function(){this.getPageList(),this.generateToken()},notSelf:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.userLocation"]?t.getLocation():!1===a.authSetting["scope.userLocation"]?t.setData({noPosition:!0},(function(){(0,o.Ko)("/idleFishWechatMiniProgram.sharing.location_exp"),t.getNotSelfData()})):t.authorizeLocation()},fail:function(a){t.authorizeLocation()}})},getLocation:function(){var t=this;(0,o.Yf)({type:"wgs84",success:function(a){t.setData({latitude:String(a.latitude),longitude:String(a.longitude)},(function(){t.getNotSelfData()}))},fail:function(a){t.setData({latitude:"",longitude:""},(function(){t.getNotSelfData()}))}})},authorizeLocation:function(){var t=this;wx.authorize({scope:"scope.userLocation",success:function(){t.getLocation()},fail:function(){t.setData({latitude:"",longitude:"",noPosition:!0},(function(){t.getNotSelfData()}))}})},onBack:function(){this.data.isSelf&&!this.data.isError?this.setData({showSelfBackPop:!0}):this.handleClose()},handleClose:function(){(0,o.ki)("/idleFishWechatMiniProgram.sharing.retention_clk"),getCurrentPages().length<=1?wx.switchTab({url:"/pages/home/index"}):wx.navigateBack()},onTapDescPop:function(){this.setData({showDescPop:!this.data.showDescPop})},onTapMainButton:function(){(0,o.ki)("/idleFishWechatMiniProgram.sharing.start_sharing_clk");var t=o.EA.$checkUserLogin();this.data.statusMsg?(0,o.CF)(this.data.statusMsg,!0,!1):t||(0,o.WO)("pages/login/index")},subscrible:function(){(0,o.ki)("/idleFishWechatMiniProgram.sharing.start_sharing_clk"),(0,o.ni)(r.Pn.shareFission)},onShareAppMessage:function(){return this.setData({shareCount:this.data.shareCount+1}),{path:"/sub-package-share/pages/share-fission/index?shareId="+this.shareId,title:"邀请你加入闲鱼官方闲置群，买卖闲置更方便",imageUrl:"https://gw.alicdn.com/imgextra/i4/O1CN01OKyXvC1qiKsNzAP57_!!6000000005529-0-tps-636-510.jpg"}},changeAmountType:function(t){var a,i=this;Number(t.currentTarget.dataset.type)!==this.data.amountType&&this.setData(((a={})["amountLists["+this.data.amountType+"].amountList"]=[],a["amountLists["+this.data.amountType+"].totalCount"]=0,a["amountLists["+this.data.amountType+"].hasMore"]=!0,a["amountLists["+this.data.amountType+"].page"]=1,a),(function(){i.setData({amountType:Number(t.currentTarget.dataset.type)},(function(){0===i.data.amountLists[i.data.amountType].amountList.length&&i.data.amountLists[i.data.amountType].hasMore&&i.debounceListPage()}))}))},onGroupChange:function(t){this.setData({showSelectDrawer:!1,currentGroup:this.data.groupList[t.detail.index],currentIndex:t.detail.index})},onTapLeft:function(){var t=(this.data.currentIndex-1+this.data.groupList.length)%this.data.groupList.length;this.setData({currentIndex:t,currentGroup:this.data.groupList[t]})},onTapRight:function(){var t=(this.data.currentIndex+1)%this.data.groupList.length;this.setData({currentIndex:t,currentGroup:this.data.groupList[t]})},onOpenSettingTap:function(){var t=this;(0,o.ki)("/idleFishWechatMiniProgram.sharing.location_clk"),wx.openSetting({success:function(a){a.authSetting["scope.userLocation"]&&t.setData({noPosition:!1},(function(){t.getLocation()}))}})},onScroll:function(t){t.detail.scrollTop>10?this.setData({showNavBar:!0}):this.setData({showNavBar:!1})},qrcodeLongPress:function(){(0,o.Up)({api:"mtop.taobao.idle.wx.event.track",v:"1.0",data:{openId:this.openId,unionId:this.unionId,event:"join_group",channel:"SHARE_FISSION",token:this.shareId}})},loadMoreAppear:function(){var t,a,i=this;this.data.amountLists[this.data.amountType].page*this.data.amountLists[this.data.amountType].pageSize>=this.data.amountLists[this.data.amountType].totalCount?this.setData(((t={})["amountLists["+this.data.amountType+"].hasMore"]=!1,t)):this.setData(((a={})["amountLists["+this.data.amountType+"].page"]=this.data.amountLists[this.data.amountType].page+1,a["amountLists["+this.data.amountType+"].hasMore"]=!0,a),(function(){i.getPageList()}))},getJoinDesc:function(t){return this.data.amountType===e.ON_THE_WAY?"已成功扫码入群":this.data.amountType===e.READY?"奖励已打款至微信":t},onSelectTap:function(){this.setData({showSelectDrawer:!0})},showScanPop:function(){(0,o.ki)("/idleFishWechatMiniProgram.sharing.scan_code_clk"),this.data.statusMsg?(0,o.CF)(this.data.statusMsg,!0,!1):this.data.isLogin?this.setData({showScanQRCode:!0}):(0,o.WO)("pages/login/index")},onRuleTap:function(){(0,o.WO)(this.data.ruleUrl)},handleBackPopAppear:function(){(0,o.Ko)("/idleFishWechatMiniProgram.sharing.retention_exp")},onJoinTap:function(){(0,o.ki)("/idleFishWechatMiniProgram.sharing.Long_press_clk")}})}},function(t){t.O(0,[9986,2993],(function(){return"lPAI",t(t.s="lPAI")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-share/pages/share-fission/index.js'});require("sub-package-share/pages/share-fission/index.js");