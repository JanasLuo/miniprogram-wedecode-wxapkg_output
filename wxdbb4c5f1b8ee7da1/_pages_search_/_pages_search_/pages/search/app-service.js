var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/search/countdown_group/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/search/countdown_show/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/search/countdown_tour/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/search/detail.json'] = {"navigationBarTitleText":"","usingComponents":{"star-rate":"/pages/mtentry/components/star-rate/_index","star":"/pages/show/components/star/index"}};
		__wxAppCode__['pages/search/index.json'] = {"navigationStyle":"custom","navigationBarTitleText":"搜索","disableScroll":true,"navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"customnavigation":"./navigation/_index","show-countdown":"./countdown_show/_index","group-countdown":"./countdown_group/_index","tour-countdown":"./countdown_tour/_index","dialog":"../../components/dialog/_index","star-rate":"/pages/mtentry/components/star-rate/_index","star":"/pages/show/components/star/index"}};
		__wxAppCode__['pages/search/navigation/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/search/wechat.json'] = {"usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/search/_movie.wxml"]=["./tpl/movie-tag.wxml",];__WXML_DEP__["./pages/search/detail.wxml"]=["./footer.wxml","./pages/cinema/_cinema-item.wxml","./pages/search/_celebrity.wxml","./pages/search/_movie.wxml","./pages/search/_play.wxml","./pages/search/_room.wxml","./pages/search/_scenery.wxml","./pages/search/_show.wxml","./pages/search/_tour-card.wxml",];__WXML_DEP__["./pages/search/index.wxml"]=["./footer.wxml","./pages/cinema/_cinema-item.wxml","./pages/search/_actor.wxml","./pages/search/_brand.wxml","./pages/search/_celebrity.wxml","./pages/search/_cinema-abtest.wxml","./pages/search/_coupon.wxml","./pages/search/_movie.wxml","./pages/search/_play.wxml","./pages/search/_rain.wxml","./pages/search/_room.wxml","./pages/search/_scenery.wxml","./pages/search/_show.wxml","./pages/search/_tour-card.wxml","./pages/search/_wish-card.wxml",];__WXML_DEP__["./pages/search/wechat.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4 || [];
function gz$gwx4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_1
__WXML_GLOBAL__.ops_cached.$gwx4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'actor'])
Z([3,'onActorClick'])
Z([a,[3,'actor-item-wrap scroll-view-stats'],[[2,'?:'],[[7],[3,'abTest']],[1,' actor-abtest'],[1,'']]])
Z([[7],[3,'celebrityUrl']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([a,[[7],[3,'tabIndex']],[3,'-actor-'],[[7],[3,'celebrityId']]])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'celebrityId']]]]]])
Z([[7],[3,'celebrityName']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_1
}
function gz$gwx4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_2)return __WXML_GLOBAL__.ops_cached.$gwx4_2
__WXML_GLOBAL__.ops_cached.$gwx4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'brand'])
Z([3,'onBrandClick'])
Z([3,'brand-item-wrap scroll-view-stats'])
Z([[7],[3,'id']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([a,[[7],[3,'tabIndex']],[3,'-brand-'],z[3]])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([3,'brand-message'])
Z([[7],[3,'brandName']])
Z([[7],[3,'onSaleProjectCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_2);return __WXML_GLOBAL__.ops_cached.$gwx4_2
}
function gz$gwx4_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_3)return __WXML_GLOBAL__.ops_cached.$gwx4_3
__WXML_GLOBAL__.ops_cached.$gwx4_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'celebrity'])
Z([3,'onTapNavi'])
Z([3,'search-celebrity scroll-view-stats'])
Z([a,[3,'/pages/actor/detail/index?actorId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([3,'celebrity-message'])
Z([[6],[[7],[3,'nm']],[3,'length']])
Z([[2,'>'],[[7],[3,'followCount']],[1,0]])
Z([[6],[[7],[3,'subName']],[3,'length']])
Z([[7],[3,'titles']])
Z([[7],[3,'representative']])
Z([3,'celebrity-abtest'])
Z([3,'onTapNaviNew'])
Z([3,'search-celebrity search-celebrity-abtest scroll-view-stats'])
Z([3,'link'])
Z([a,z[3][1],z[3][2]])
Z(z[4])
Z([a,[[7],[3,'tabIndex']],[3,'-celebrity-'],z[3][2]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx4_3);return __WXML_GLOBAL__.ops_cached.$gwx4_3
}
function gz$gwx4_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_4)return __WXML_GLOBAL__.ops_cached.$gwx4_4
__WXML_GLOBAL__.ops_cached.$gwx4_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-abtest'])
Z([3,'cinema-container-abtest scroll-view-stats'])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([a,[[7],[3,'tabIndex']],[3,'-cinema-'],[[7],[3,'id']]])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([3,'cinema-name'])
Z([[2,'&&'],[[7],[3,'sellPrice']],[[2,'!='],[[7],[3,'sellPrice']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'sellPriceNew']],[1,1]],[[2,'!=='],[[6],[[7],[3,'sellPriceNew']],[1,1]],[1,'0']]])
Z([[2,'&&'],[[7],[3,'referencePrice']],[[2,'!='],[[7],[3,'referencePrice']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'referencePriceNew']],[1,1]],[[2,'!=='],[[6],[[7],[3,'referencePriceNew']],[1,1]],[1,'0']]])
Z([[7],[3,'distanceDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_4);return __WXML_GLOBAL__.ops_cached.$gwx4_4
}
function gz$gwx4_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_5)return __WXML_GLOBAL__.ops_cached.$gwx4_5
__WXML_GLOBAL__.ops_cached.$gwx4_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon'])
Z([3,'doNothing'])
Z([3,'search-coupon-content'])
Z([a,[3,'background-image: url('],[[7],[3,'backgroundImg']],[3,')']])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([3,'coupon-info'])
Z([3,'coupon-value'])
Z([[2,'!=='],[[7],[3,'type']],[1,4]])
Z([[2,'==='],[[7],[3,'type']],[1,4]])
Z([[7],[3,'effectiveTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_5);return __WXML_GLOBAL__.ops_cached.$gwx4_5
}
function gz$gwx4_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_6)return __WXML_GLOBAL__.ops_cached.$gwx4_6
__WXML_GLOBAL__.ops_cached.$gwx4_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'movie'])
Z([3,'onTapNavi'])
Z([3,'movie clearfix scroll-view-stats'])
Z([[2,'||'],[[7],[3,'itemJumpUrl']],[[2,'+'],[1,'/pages/movie/movie?movieId\x3d'],[[7],[3,'id']]]])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'vodPlay']],[[2,'!='],[[7],[3,'showst']],[1,3]]],[1,'b_o9g87yom'],[1,'']])
Z([[9],[[9],[[8],'movieId',[[7],[3,'id']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'type',[[7],[3,'bidType']]]]])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'vodPlay']],[[2,'!='],[[7],[3,'showst']],[1,3]]],[1,'b_84b7gmjw'],[1,'']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'vodPlay']],[[2,'!='],[[7],[3,'showst']],[1,3]]],[[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[8],'type',[[7],[3,'bidType']]]]],[[8],'movieId',[[7],[3,'id']]]],[1,'']])
Z([[2,'||'],[[7],[3,'openType']],[1,'navigate']])
Z([3,'movie-content flex flex-column'])
Z([3,'title-wrapper'])
Z([3,'movie-name-tag'])
Z([[7],[3,'versionList']])
Z([3,'index'])
Z([[9],[[8],'tag',[[6],[[7],[3,'item']],[3,'tag']]],[[8],'isIMAX',[[6],[[7],[3,'item']],[3,'isIMAX']]]])
Z([3,'movie-tag'])
Z([[7],[3,'preShow']])
Z([[7],[3,'promotionTag']])
Z([[7],[3,'scoreShow']])
Z([3,'movie-desc'])
Z([[6],[[7],[3,'subName']],[3,'length']])
Z([[2,'||'],[[7],[3,'movieTypeDesc']],[[7],[3,'cat']]])
Z([[7],[3,'movieTypeDesc']])
Z([[7],[3,'actor']])
Z([[7],[3,'movieShowDesc']])
Z([3,'movie-abtest'])
Z([3,'onTapNaviNew'])
Z([3,'movie movie-abtest clearfix scroll-view-stats'])
Z([3,'link'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[16])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'scoreShowNew']],[3,'length']],[1,0]])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([3,'movie-abtest-aliencard'])
Z(z[26])
Z([3,'movie movie-abtest-aliencard clearfix scroll-view-stats'])
Z(z[28])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'onPosterChagne'])
Z([3,'movie-poster'])
Z([[7],[3,'current']])
Z([3,'true'])
Z([3,'3000'])
Z([3,'photo'])
Z([[7],[3,'crossPhotoUrls']])
Z(z[13])
Z([3,'popOpen'])
Z([3,'movie-poster-item'])
Z([[6],[[7],[3,'photo']],[3,'gotoUrl']])
Z([[7],[3,'id']])
Z([[6],[[7],[3,'photo']],[3,'type']])
Z([[2,'==='],[[6],[[7],[3,'photo']],[3,'type']],[1,'video']])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[16])
Z(z[17])
Z(z[40])
Z(z[19])
Z(z[20])
Z(z[21])
Z([3,'message-view'])
Z(z[22])
Z(z[23])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx4_6);return __WXML_GLOBAL__.ops_cached.$gwx4_6
}
function gz$gwx4_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_7)return __WXML_GLOBAL__.ops_cached.$gwx4_7
__WXML_GLOBAL__.ops_cached.$gwx4_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'play'])
Z([3,'jumpBefore'])
Z([3,'store-list-item scroll-view-stats'])
Z([[7],[3,'poiId']])
Z([[7],[3,'index']])
Z([[7],[3,'name']])
Z([[7],[3,'jumpUrl']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]],[[8],'keyword',[[7],[3,'keyword']]]]]])
Z([3,'item-info'])
Z([3,'detail-score'])
Z([[7],[3,'score']])
Z([[7],[3,'averagePrice']])
Z([[7],[3,'distanceDesc']])
Z([3,'index'])
Z([3,'merchItem'])
Z([[7],[3,'deals']])
Z([3,'goodId'])
Z([[9],[[9],[[9],[[10],[[7],[3,'merchItem']]],[[8],'poiId',[[7],[3,'poiId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'stype',[[7],[3,'stype']]]])
Z([3,'deal-item'])
Z(z[19])
Z(z[1])
Z([3,'merchan-item'])
Z([[7],[3,'goodId']])
Z(z[4])
Z([[7],[3,'stype']])
Z([[9],[[9],[[9],[[8],'deal_id',[[7],[3,'goodId']]],[[8],'index',[[7],[3,'index']]]],[[8],'stype',[[7],[3,'stype']]]],[[8],'style',[[7],[3,'stype']]]])
Z(z[6])
Z([1,'b_movie_5isytguo_mc'])
Z([[9],[[9],[[8],'deal_id',[[7],[3,'goodId']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]]]])
Z([[7],[3,'discountDesc']])
Z([[2,'!='],[[7],[3,'discount']],[1,0]])
Z([3,'play-abtest'])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'onTapNaviPlay'],[1,'doLogin']])
Z([3,'store-list-item store-list-item-abtest scroll-view-stats'])
Z([[7],[3,'entertainmentType']])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'link'],[1,'login']])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([a,[[7],[3,'tabIndex']],[3,'-play-'],[[7],[3,'id']]])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'merchItem']]],[[8],'poiId',[[7],[3,'poiId']]]],[[8],'index',[[7],[3,'index']]]],[[8],'stype',[[7],[3,'stype']]]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'entertainmentType',[[7],[3,'entertainmentType']]]])
Z([3,'deal-item-abtest'])
Z(z[54])
Z(z[33])
Z(z[22])
Z(z[35])
Z(z[23])
Z(z[4])
Z(z[36])
Z(z[25])
Z(z[26])
Z(z[6])
Z(z[28])
Z(z[29])
Z(z[30])
Z([3,'merchan-detail scroll-view-stats'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'preferentialTag']],[[6],[[7],[3,'preferentialTag']],[3,'content']]],[[6],[[7],[3,'preferentialTag']],[3,'backgroundColor']]],[[6],[[7],[3,'preferentialTag']],[3,'contentColor']]])
Z([[2,'&&'],[[7],[3,'discount']],[[2,'!='],[[7],[3,'discount']],[1,0]]])
Z([[2,'==='],[[7],[3,'discountMark']],[1,1]])
Z([[7],[3,'originPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_7);return __WXML_GLOBAL__.ops_cached.$gwx4_7
}
function gz$gwx4_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_8)return __WXML_GLOBAL__.ops_cached.$gwx4_8
__WXML_GLOBAL__.ops_cached.$gwx4_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rain'])
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_8);return __WXML_GLOBAL__.ops_cached.$gwx4_8
}
function gz$gwx4_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_9)return __WXML_GLOBAL__.ops_cached.$gwx4_9
__WXML_GLOBAL__.ops_cached.$gwx4_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'room'])
Z([3,'jumpBefore'])
Z([3,'room-item-wrapper scroll-view-stats'])
Z([[7],[3,'pageUrl']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([3,'room-content'])
Z([3,'room-info room-time text-ellipsis'])
Z([[7],[3,'participant']])
Z([[7],[3,'duration']])
Z([[7],[3,'poiName']])
Z(z[10])
Z([[7],[3,'showMark']])
Z([[7],[3,'minPrice']])
Z([[7],[3,'priceSuffix']])
Z([[7],[3,'score']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_9);return __WXML_GLOBAL__.ops_cached.$gwx4_9
}
function gz$gwx4_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_10)return __WXML_GLOBAL__.ops_cached.$gwx4_10
__WXML_GLOBAL__.ops_cached.$gwx4_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scenery'])
Z([3,'onTapNavi'])
Z([3,'scenery-item-wrapper scroll-view-stats'])
Z([[7],[3,'url']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([3,'scenery-content'])
Z([3,'category-wrapper text-ellipsis'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'trip']],[1,1]],[[7],[3,'rating']]])
Z([[2,'&&'],[[7],[3,'thirdCategoryName']],[[2,'>'],[[6],[[7],[3,'thirdCategoryName']],[3,'length']],[1,0]]])
Z([[7],[3,'areaName']])
Z([3,'scenery-status'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'statusTag']],[[6],[[7],[3,'statusTag']],[3,'content']]],[[6],[[7],[3,'statusTag']],[3,'backgroundColor']]],[[6],[[7],[3,'statusTag']],[3,'contentColor']]])
Z([[7],[3,'openInfo']])
Z([[7],[3,'minPrice']])
Z([3,'scenery-price'])
Z([[6],[[7],[3,'minPrice']],[3,'free']])
Z([[6],[[7],[3,'minPrice']],[3,'priceDesc']])
Z([[6],[[7],[3,'minPrice']],[3,'priceSuffix']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'preferentialTag']],[[6],[[7],[3,'preferentialTag']],[3,'content']]],[[6],[[7],[3,'preferentialTag']],[3,'backgroundColor']]],[[6],[[7],[3,'preferentialTag']],[3,'contentColor']]])
Z([3,'scenery-abtest'])
Z([3,'onTapNaviNew'])
Z([3,'scenery-item-wrapper scenery-item-wrapper-abtest scroll-view-stats'])
Z([3,'link'])
Z(z[3])
Z(z[4])
Z([a,[[7],[3,'tabIndex']],[3,'-scenery-'],[[7],[3,'id']]])
Z(z[5])
Z(z[6])
Z([[2,'||'],[[2,'||'],[[7],[3,'score']],[[2,'&&'],[[7],[3,'thirdCategoryName']],[[2,'>'],[[6],[[7],[3,'thirdCategoryName']],[3,'length']],[1,0]]]],[[7],[3,'areaName']]])
Z([3,'category-wrapper'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'trip']],[1,1]],[[2,'>'],[[7],[3,'score']],[1,0]]])
Z([3,'star-rate'])
Z([[7],[3,'score']])
Z(z[9])
Z(z[10])
Z([3,'scenery-extra-info'])
Z(z[11])
Z(z[19])
Z(z[12])
Z(z[13])
Z([[7],[3,'minPriceNew']])
Z(z[15])
Z([[6],[[7],[3,'minPriceNew']],[3,'free']])
Z([[6],[[7],[3,'minPriceNew']],[3,'priceDesc']])
Z([[6],[[7],[3,'minPriceNew']],[3,'decimalPriceDesc']])
Z([[6],[[7],[3,'minPriceNew']],[3,'priceSuffix']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_10);return __WXML_GLOBAL__.ops_cached.$gwx4_10
}
function gz$gwx4_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_11)return __WXML_GLOBAL__.ops_cached.$gwx4_11
__WXML_GLOBAL__.ops_cached.$gwx4_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'show'])
Z([3,'onTapNavi'])
Z([3,'show-item-wrapper scroll-view-stats'])
Z([[7],[3,'pageUrl']])
Z([3,'b_movie_b_9rd2o0ep_mv'])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]]]])
Z([[7],[3,'thursdayListTag']])
Z([3,'show-content'])
Z([[2,'||'],[[7],[3,'star']],[[7],[3,'billBoardTitle']]])
Z([3,'show-star'])
Z([[7],[3,'star']])
Z([[7],[3,'score']])
Z(z[10])
Z([[2,'&&'],[[7],[3,'star']],[[7],[3,'billBoardTitle']]])
Z([[7],[3,'billBoardTitle']])
Z([3,'show-bottom text-ellipsis'])
Z([[2,'&&'],[[7],[3,'tagPromotion']],[[2,'=='],[[7],[3,'tagPromotion']],[1,'即将开抢']]])
Z([[7],[3,'priceDesc']])
Z([3,'index'])
Z(z[17])
Z([3,'show-abtest'])
Z([3,'onTapNaviNew'])
Z([3,'show-item-wrapper show-abtest scroll-view-stats'])
Z([3,'link'])
Z(z[3])
Z(z[4])
Z([a,[[7],[3,'tabIndex']],[3,'-show-'],[[7],[3,'id']]])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'custom',[[9],[[9],[[9],[[9],[[9],[[8],'stype',[[7],[3,'stype']]],[[8],'style',[[7],[3,'stype']]]],[[8],'position',[[7],[3,'index']]]],[[8],'id',[[7],[3,'id']]]],[[8],'card_type',[[2,'?:'],[[2,'||'],[[7],[3,'groupPurchase']],[[7],[3,'saleTags']]],[1,4],[1,3]]]],[[8],'performance_type',[[7],[3,'categoryId']]]]]])
Z([3,'show-img-wrapper'])
Z([[2,'==='],[[7],[3,'statusCode']],[1,4]])
Z([[9],[[9],[[8],'id',[[7],[3,'id']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[10],[[7],[3,'countdownInfo']]]])
Z([[2,'==='],[[7],[3,'statusCode']],[1,3]])
Z([[2,'==='],[[7],[3,'statusCode']],[1,2]])
Z([[2,'==='],[[7],[3,'statusCode']],[1,1]])
Z(z[7])
Z([3,'no-fixed'])
Z([[2,'||'],[[2,'>'],[[7],[3,'score']],[1,0]],[[7],[3,'billBoardTitle']]])
Z(z[9])
Z([[2,'>'],[[7],[3,'score']],[1,0]])
Z(z[14])
Z([[7],[3,'celebrityInfos']])
Z([3,'show-addr text-ellipsis'])
Z([[2,'==='],[[7],[3,'priceRangeType']],[1,0]])
Z([[2,'&&'],[[6],[[7],[3,'priceDescV1']],[1,1]],[[2,'!=='],[[6],[[7],[3,'priceDescV1']],[1,1]],[1,'0']]])
Z([[2,'&&'],[[6],[[7],[3,'priceDescNew']],[1,1]],[[2,'!=='],[[6],[[7],[3,'priceDescNew']],[1,1]],[1,'0']]])
Z([[7],[3,'groupPurchase']])
Z([[9],[[9],[[8],'id',[[7],[3,'id']]],[[8],'tabIndex',[[7],[3,'tabIndex']]]],[[10],[[7],[3,'groupPurchase']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_11);return __WXML_GLOBAL__.ops_cached.$gwx4_11
}
function gz$gwx4_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_12)return __WXML_GLOBAL__.ops_cached.$gwx4_12
__WXML_GLOBAL__.ops_cached.$gwx4_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tour-card'])
Z([3,'tour-card-wrapper'])
Z([3,'onActorClick'])
Z([3,'tour-info scroll-view-stats'])
Z([[9],[[9],[[8],'celebrity_id',[[7],[3,'celebrityId']]],[[8],'tour_id',[[7],[3,'tourId']]]],[[8],'keyword',[[12],[[6],[[7],[3,'tool']],[3,'replaceStr']],[[5],[[7],[3,'keyword']]]]]])
Z([[7],[3,'celebrityUrl']])
Z([3,'b_movie_qd7gvbv1_mc'])
Z([[9],[[8],'custom',[[9],[[8],'celebrity_id',[[7],[3,'celebrityId']]],[[8],'tour_id',[[7],[3,'tourId']]]]],[[8],'keyword',[[12],[[6],[[7],[3,'tool']],[3,'replaceStr']],[[5],[[7],[3,'keyword']]]]]])
Z([3,'b_movie_71xdpgwa_mv'])
Z([a,[[7],[3,'tabIndex']],[3,'-tour-'],[[7],[3,'tourId']]])
Z(z[7])
Z([3,'tour-name-wrapper'])
Z([[7],[3,'tourName']])
Z([[2,'>'],[[7],[3,'cityNum']],[1,0]])
Z([3,'city-num-wrapper'])
Z([[7],[3,'cityNumDesc']])
Z([[2,'>'],[[7],[3,'inPreCityNum']],[1,0]])
Z(z[16])
Z([[2,'&&'],[[7],[3,'abTest']],[[7],[3,'countdownInfo']]])
Z([[9],[[9],[[8],'tabIndex',[[7],[3,'tabIndex']]],[[8],'id',[[7],[3,'tourId']]]],[[10],[[7],[3,'countdownInfo']]]])
Z([3,'width: 100%'])
Z([[7],[3,'isShowAllTour']])
Z([[2,'!'],[[7],[3,'isShowAllTour']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_12);return __WXML_GLOBAL__.ops_cached.$gwx4_12
}
function gz$gwx4_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_13)return __WXML_GLOBAL__.ops_cached.$gwx4_13
__WXML_GLOBAL__.ops_cached.$gwx4_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wish-card'])
Z([[7],[3,'cityInfos']])
Z([3,'index'])
Z([3,'onAddWishClick'])
Z([3,'city-item'])
Z([[7],[3,'celebrityId']])
Z([[6],[[7],[3,'item']],[3,'cityId']])
Z([[7],[3,'index']])
Z([[7],[3,'resultIndex']])
Z([[9],[[9],[[9],[[9],[[8],'celebrity_id',[[7],[3,'celebrityId']]],[[8],'name',[[6],[[7],[3,'item']],[3,'cityName']]]],[[8],'position',[[7],[3,'index']]]],[[8],'style',[[6],[[7],[3,'item']],[3,'wishStatus']]]],[[8],'keyword',[[12],[[6],[[7],[3,'tool']],[3,'replaceStr']],[[5],[[7],[3,'keyword']]]]]])
Z([3,'b_movie_yjysy890_mc'])
Z([[9],[[8],'custom',[[9],[[9],[[9],[[9],[[8],'celebrity_id',[[7],[3,'celebrityId']]],[[8],'name',[[6],[[7],[3,'item']],[3,'cityName']]]],[[8],'position',[[7],[3,'index']]]],[[8],'style',[[6],[[7],[3,'item']],[3,'wishStatus']]]],[[8],'button',[[6],[[7],[3,'item']],[3,'locationDesc']]]]],[[8],'keyword',[[12],[[6],[[7],[3,'tool']],[3,'replaceStr']],[[5],[[7],[3,'keyword']]]]]])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'wishStatus']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'hot']],[[6],[[7],[3,'WISH_CORD_HOT_STATUS']],[3,'hot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_13);return __WXML_GLOBAL__.ops_cached.$gwx4_13
}
__WXML_GLOBAL__.ops_set.$gwx4=z;
__WXML_GLOBAL__.ops_init.$gwx4=true;
var nv_require=function(){var nnm={"m_./pages/search/_movie.wxml:tools":np_0,"m_./pages/search/_scenery.wxml:tools":np_1,"p_./pages/search/scripts/_tool.wxs":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/search/_movie.wxml']={};
f_['./pages/search/_movie.wxml']['tools'] =nv_require("m_./pages/search/_movie.wxml:tools");
function np_0(){var nv_module={nv_exports:{}};function nv_getViewBid(nv_showst,nv_onlyPreShow){var nv_bid = '';if (nv_onlyPreShow){nv_bid = 'b_movie_blhgspcl_mv'} else if (nv_showst == 3){nv_bid = 'b_movie_4o9sosot_mv'} else if (nv_showst == 4){nv_bid = 'b_movie_5elxfm22_mv'};return(nv_bid)};function nv_getValBid(nv_showst,nv_onlyPreShow,nv_val_bid){var nv_bid = '';if (nv_onlyPreShow){nv_bid = 'b_movie_blhgspcl_mc'} else if (nv_showst == 3){nv_bid = 'b_movie_4o9sosot_mc'} else if (nv_showst == 4){nv_bid = nv_val_bid ? nv_val_bid:'b_movie_5elxfm22_mc'};return(nv_bid)};function nv_formatCat(nv_str){var nv_result = '';if (nv_str){nv_result = nv_str.nv_split('/').nv_join(' ')};return(nv_result)};function nv_formatActorLine(nv_str){var nv_arr = nv_str.nv_split(' | ');if (nv_arr.nv_length > 1){if (nv_arr[(0)] && nv_arr[(1)]){nv_arr.nv_splice(1,0,'')} else if (!nv_arr[(0)] && !nv_arr[(1)]){nv_arr = ['']}};return(nv_arr)};nv_module.nv_exports = ({nv_getViewBid:nv_getViewBid,nv_getValBid:nv_getValBid,nv_formatCat:nv_formatCat,nv_formatActorLine:nv_formatActorLine,});return nv_module.nv_exports;}

f_['./pages/search/_scenery.wxml']={};
f_['./pages/search/_scenery.wxml']['tools'] =nv_require("m_./pages/search/_scenery.wxml:tools");
function np_1(){var nv_module={nv_exports:{}};function nv_formatCategoryLine(nv_str){var nv_arr = nv_str.nv_split('|');if (nv_arr.nv_length > 1){if (nv_arr[(0)] && nv_arr[(1)]){nv_arr.nv_splice(1,0,'')} else if (!nv_arr[(0)] && !nv_arr[(1)]){nv_arr = ['']}};return(nv_arr)};nv_module.nv_exports = ({nv_formatCategoryLine:nv_formatCategoryLine,});return nv_module.nv_exports;}

f_['./pages/search/_tour-card.wxml']={};
f_['./pages/search/_tour-card.wxml']['tool'] =f_['./pages/search/scripts/_tool.wxs'] || nv_require("p_./pages/search/scripts/_tool.wxs");
f_['./pages/search/_tour-card.wxml']['tool']();

f_['./pages/search/_wish-card.wxml']={};
f_['./pages/search/_wish-card.wxml']['tool'] =f_['./pages/search/scripts/_tool.wxs'] || nv_require("p_./pages/search/scripts/_tool.wxs");
f_['./pages/search/_wish-card.wxml']['tool']();

f_['./pages/search/scripts/_tool.wxs'] = nv_require("p_./pages/search/scripts/_tool.wxs");
function np_2(){var nv_module={nv_exports:{}};function nv_replaceStr(nv_value){var nv_regExp = nv_getRegExp('(^\x5cs*)|(\x5cs*$)','g');nv_value = nv_value.nv_replace(nv_regExp,'');return(nv_value)};nv_module.nv_exports.nv_replaceStr = nv_replaceStr;return nv_module.nv_exports;}

var x=['./pages/search/_actor.wxml','./pages/search/_brand.wxml','./pages/search/_celebrity.wxml','./pages/search/_cinema-abtest.wxml','./pages/search/_coupon.wxml','./pages/search/_movie.wxml','/tpl/movie-tag.wxml','./pages/search/_play.wxml','./pages/search/_rain.wxml','./pages/search/_room.wxml','./pages/search/_scenery.wxml','./pages/search/_show.wxml','./pages/search/_tour-card.wxml','./pages/search/_wish-card.wxml'];d_[x[0]]={}
d_[x[0]]["actor"]=function(e,s,r,gg){
var z=gz$gwx4_1()
var b=x[0]+':actor'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_actor.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',1,'class',1,'data-url',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["brand"]=function(e,s,r,gg){
var z=gz$gwx4_2()
var b=x[1]+':brand'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_brand.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',1,'class',1,'data-id',2,'data-view_bid',3,'data-view_key',4,'data-view_lab',5],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx4_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["celebrity"]=function(e,s,r,gg){
var z=gz$gwx4_3()
var b=x[2]+':celebrity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_celebrity.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-url',2,'data-view_bid',3,'data-view_lab',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',6,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var oH=_v()
_(oD,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["celebrity-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_3()
var b=x[2]+':celebrity-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_celebrity.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',13,'class',1,'data-mytype',2,'data-url',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',20,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
var oH=_v()
_(oD,oH)
if(_oz(z,22,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,23,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,24,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,25,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx4_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["cinema-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_4()
var b=x[3]+':cinema-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_cinema-abtest.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'class',1,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',5,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,6,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,7,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
else if(_oz(z,8,e,s,gg)){fE.wxVkey=2
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx4_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["coupon"]=function(e,s,r,gg){
var z=gz$gwx4_5()
var b=x[4]+':coupon'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_coupon.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'style',2],[],e,s,gg)
var xC=_n('view')
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',6,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,8,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,9,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
}
else{oD.wxVkey=2
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx4_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["movie"]=function(e,s,r,gg){
var z=gz$gwx4_6()
var b=x[5]+':movie'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_movie.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'data-view_lab',6,'openType',7],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',9,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',10,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',11,e,s,gg)
var cI=_v()
_(cF,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=_oz(z,15,aL,lK,gg)
var xQ=_gd(x[5],oP,e_,d_)
if(xQ){
var oR=_1z(z,14,aL,lK,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[5],1,2243)
return tM
}
cI.wxXCkey=2
_2z(z,12,oJ,e,s,gg,cI,'item','index','index')
var hG=_v()
_(cF,hG)
if(_oz(z,16,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,17,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,18,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var fS=_n('view')
_rz(z,fS,'class',19,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,20,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,21,e,s,gg)){hU.wxVkey=1
var oX=_v()
_(hU,oX)
if(_oz(z,22,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,23,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,24,e,s,gg)){cW.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(xC,fS)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["movie-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_6()
var b=x[5]+':movie-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_movie.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',26,'class',1,'data-mytype',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7,'openType',8],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',35,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',36,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',37,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,38,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,39,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,40,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',41,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,42,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,43,e,s,gg)){lK.wxVkey=1
var eN=_v()
_(lK,eN)
if(_oz(z,44,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,45,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,46,e,s,gg)){tM.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(xC,cI)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[5]]["movie-abtest-aliencard"]=function(e,s,r,gg){
var z=gz$gwx4_6()
var b=x[5]+':movie-abtest-aliencard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_movie.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',48,'class',1,'data-mytype',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7,'openType',8],[],e,s,gg)
var xC=_mz(z,'swiper',['autoplay',-1,'circular',-1,'bindchange',57,'class',1,'current',2,'indicatorDots',3,'interval',4],[],e,s,gg)
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'swiper-item',['catchtap',65,'class',1,'data-gotourl',2,'data-movieid',3,'data-type',4],[],hG,cF,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,70,hG,cF,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(oH,oJ)
return oH
}
oD.wxXCkey=2
_2z(z,63,fE,e,s,gg,oD,'photo','index','index')
_(oB,xC)
var aL=_n('view')
_rz(z,aL,'class',71,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',72,e,s,gg)
var bO=_n('view')
_rz(z,bO,'class',73,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,74,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,75,e,s,gg)){xQ.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(tM,bO)
var eN=_v()
_(tM,eN)
if(_oz(z,76,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(aL,tM)
var oR=_n('view')
_rz(z,oR,'class',77,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,78,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,79,e,s,gg)){cT.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',80,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,81,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,82,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(cT,oV)
}
var hU=_v()
_(oR,hU)
if(_oz(z,83,e,s,gg)){hU.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(aL,oR)
_(oB,aL)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx4_6()
var hG=e_[x[5]].i
_ai(hG,x[6],e_,x[5],1,938)
hG.pop()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[x[6]],ic:[]}
d_[x[7]]={}
d_[x[7]]["play"]=function(e,s,r,gg){
var z=gz$gwx4_7()
var b=x[7]+':play'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_play.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-poi-id',2,'data-store-index',3,'data-store-name',4,'data-url',5,'data-view_bid',6,'data-view_lab',7],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',9,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',10,e,s,gg)
var hG=_n('star-rate')
_rz(z,hG,'number',11,e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,13,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
var oH=_v()
_(oB,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
var bO=_oz(z,19,lK,oJ,gg)
var oP=_gd(x[7],bO,e_,d_)
if(oP){
var xQ=_1z(z,18,lK,oJ,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[7],1,1190)
return aL
}
oH.wxXCkey=2
_2z(z,16,cI,e,s,gg,oH,'merchItem','index','goodId')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[7]]["deal-item"]=function(e,s,r,gg){
var z=gz$gwx4_7()
var b=x[7]+':deal-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_play.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',21,'class',1,'data-id',2,'data-index',3,'data-stype',4,'data-tag_lab',5,'data-url',6,'data-val_bid',7,'data-val_lab',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,30,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,31,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[7]]["play-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_7()
var b=x[7]+':play-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_play.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',33,'class',1,'data-entertainmenttype',2,'data-mytype',3,'data-poi-id',4,'data-store-index',5,'data-store-name',6,'data-url',7,'data-view_bid',8,'data-view_key',9,'data-view_lab',10],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',44,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',45,e,s,gg)
var hG=_n('star-rate')
_rz(z,hG,'number',46,e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,47,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,48,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
var oH=_v()
_(oB,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
var bO=_oz(z,54,lK,oJ,gg)
var oP=_gd(x[7],bO,e_,d_)
if(oP){
var xQ=_1z(z,53,lK,oJ,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[7],1,3909)
return aL
}
oH.wxXCkey=2
_2z(z,51,cI,e,s,gg,oH,'merchItem','index','goodId')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[7]]["deal-item-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_7()
var b=x[7]+':deal-item-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_play.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',56,'class',1,'data-entertainmenttype',2,'data-id',3,'data-index',4,'data-mytype',5,'data-stype',6,'data-tag_lab',7,'data-url',8,'data-val_bid',9,'data-val_lab',10],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,67,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',68,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,69,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,70,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
if(_oz(z,71,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,72,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx4_7()
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["rain"]=function(e,s,r,gg){
var z=gz$gwx4_8()
var b=x[8]+':rain'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_rain.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx4_8()
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["room"]=function(e,s,r,gg){
var z=gz$gwx4_9()
var b=x[9]+':room'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_room.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-url',2,'data-view_bid',3,'data-view_lab',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',6,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,9,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,hG)
var oJ=_v()
_(xC,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
if(_oz(z,11,tM,aL,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return eN
}
oJ.wxXCkey=2
_2z(z,10,lK,e,s,gg,oJ,'item','index','')
var oD=_v()
_(xC,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,13,e,s,gg)){fE.wxVkey=1
var xQ=_v()
_(fE,xQ)
if(_oz(z,14,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,15,e,s,gg)){cF.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m8=function(e,s,r,gg){
var z=gz$gwx4_9()
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["scenery"]=function(e,s,r,gg){
var z=gz$gwx4_10()
var b=x[10]+':scenery'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_scenery.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-url',2,'data-view_bid',3,'data-view_lab',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',6,e,s,gg)
var fE=_n('view')
var cF=_n('view')
_rz(z,cF,'class',7,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,8,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,10,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,cF)
var oJ=_n('view')
_rz(z,oJ,'class',11,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,12,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,13,e,s,gg)){aL.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
_(fE,oJ)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',15,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
}
else if(_oz(z,17,e,s,gg)){eN.wxVkey=2
var oP=_v()
_(eN,oP)
if(_oz(z,18,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,19,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(oD,tM)
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[10]]["scenery-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_10()
var b=x[10]+':scenery-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_scenery.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',21,'class',1,'data-mytype',2,'data-url',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',28,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,29,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',30,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,31,e,s,gg)){cF.wxVkey=1
var cI=_mz(z,'star-rate',['class',32,'number',1],[],e,s,gg)
_(cF,cI)
}
var hG=_v()
_(fE,hG)
if(_oz(z,34,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,35,e,s,gg)){oH.wxVkey=1
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,fE)
}
var oJ=_n('view')
_rz(z,oJ,'class',36,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',37,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,38,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,39,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,40,e,s,gg)){bO.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
_(oJ,aL)
var lK=_v()
_(oJ,lK)
if(_oz(z,41,e,s,gg)){lK.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',42,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,43,e,s,gg)){xQ.wxVkey=1
}
else if(_oz(z,44,e,s,gg)){xQ.wxVkey=2
var oR=_v()
_(xQ,oR)
if(_oz(z,45,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,46,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
}
xQ.wxXCkey=1
_(lK,oP)
}
lK.wxXCkey=1
_(xC,oJ)
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx4_10()
return r
}
e_[x[10]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["show"]=function(e,s,r,gg){
var z=gz$gwx4_11()
var b=x[11]+':show'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_show.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-url',2,'data-view_bid',3,'data-view_lab',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
var oD=_n('view')
_rz(z,oD,'class',7,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',9,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
var oJ=_mz(z,'star',['score',11,'star',1],[],e,s,gg)
_(hG,oJ)
}
var oH=_v()
_(cF,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,14,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
cI.wxXCkey=1
_(fE,cF)
}
var lK=_n('view')
_rz(z,lK,'class',15,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,16,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,19,oP,bO,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return xQ
}
tM.wxXCkey=2
_2z(z,17,eN,e,s,gg,tM,'item','index','index')
aL.wxXCkey=1
_(oD,lK)
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[11]]["show-abtest"]=function(e,s,r,gg){
var z=gz$gwx4_11()
var b=x[11]+':show-abtest'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_show.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',21,'class',1,'data-mytype',2,'data-url',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',28,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,29,e,s,gg)){oD.wxVkey=1
var fE=_n('show-countdown')
_rz(z,fE,'countdownInfo',30,e,s,gg)
_(oD,fE)
}
else if(_oz(z,31,e,s,gg)){oD.wxVkey=2
}
else if(_oz(z,32,e,s,gg)){oD.wxVkey=3
}
else if(_oz(z,33,e,s,gg)){oD.wxVkey=4
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
var cF=_n('view')
_rz(z,cF,'class',34,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',35,e,s,gg)
var cI=_n('view')
var oJ=_v()
_(cI,oJ)
if(_oz(z,36,e,s,gg)){oJ.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',37,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,38,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,39,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,aL)
}
var lK=_v()
_(cI,lK)
if(_oz(z,40,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
var bO=_n('view')
_rz(z,bO,'class',41,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,42,e,s,gg)){oP.wxVkey=1
var xQ=_v()
_(oP,xQ)
if(_oz(z,43,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
}
else{oP.wxVkey=2
var oR=_v()
_(oP,oR)
if(_oz(z,44,e,s,gg)){oR.wxVkey=1
}
oR.wxXCkey=1
}
oP.wxXCkey=1
_(oH,bO)
_(cF,oH)
var hG=_v()
_(cF,hG)
if(_oz(z,45,e,s,gg)){hG.wxVkey=1
var fS=_n('group-countdown')
_rz(z,fS,'groupPurchase',46,e,s,gg)
_(hG,fS)
}
hG.wxXCkey=1
hG.wxXCkey=3
_(oB,cF)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx4_11()
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["tour-card"]=function(e,s,r,gg){
var z=gz$gwx4_12()
var b=x[12]+':tour-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_tour-card.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var cF=_mz(z,'view',['data-no_repeat_view',-1,'bind:tap',2,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7,'data-view_lab',8],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',11,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,12,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,13,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',14,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,15,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,16,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,17,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,oJ)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(cF,hG)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,18,e,s,gg)){xC.wxVkey=1
var eN=_mz(z,'tour-countdown',['countdownInfo',19,'style',1],[],e,s,gg)
_(xC,eN)
}
var oD=_v()
_(oB,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,22,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx4_12()
return r
}
e_[x[12]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
d_[x[13]]["wish-card"]=function(e,s,r,gg){
var z=gz$gwx4_13()
var b=x[13]+':wish-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/search/_wish-card.wxml"],"",1)
if(p_[b]){_wl(b,x[13]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_mz(z,'view',['catch:tap',3,'class',1,'data-celebrity_id',2,'data-ci',3,'data-index',4,'data-result_index',5,'data-tag_lab',6,'data-val_bid',7,'data-val_lab',8,'data-view_lab',9,'data-wish_status',10],[],fE,oD,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,14,fE,oD,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(cF,oH)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx4_13()
return r
}
e_[x[13]]={f:m12,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_actor.wxml'] = [$gwx4, './pages/search/_actor.wxml'];else __wxAppCode__['pages/search/_actor.wxml'] = $gwx4( './pages/search/_actor.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_brand.wxml'] = [$gwx4, './pages/search/_brand.wxml'];else __wxAppCode__['pages/search/_brand.wxml'] = $gwx4( './pages/search/_brand.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_celebrity.wxml'] = [$gwx4, './pages/search/_celebrity.wxml'];else __wxAppCode__['pages/search/_celebrity.wxml'] = $gwx4( './pages/search/_celebrity.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_cinema-abtest.wxml'] = [$gwx4, './pages/search/_cinema-abtest.wxml'];else __wxAppCode__['pages/search/_cinema-abtest.wxml'] = $gwx4( './pages/search/_cinema-abtest.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_coupon.wxml'] = [$gwx4, './pages/search/_coupon.wxml'];else __wxAppCode__['pages/search/_coupon.wxml'] = $gwx4( './pages/search/_coupon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_movie.wxml'] = [$gwx4, './pages/search/_movie.wxml'];else __wxAppCode__['pages/search/_movie.wxml'] = $gwx4( './pages/search/_movie.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_play.wxml'] = [$gwx4, './pages/search/_play.wxml'];else __wxAppCode__['pages/search/_play.wxml'] = $gwx4( './pages/search/_play.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_rain.wxml'] = [$gwx4, './pages/search/_rain.wxml'];else __wxAppCode__['pages/search/_rain.wxml'] = $gwx4( './pages/search/_rain.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_room.wxml'] = [$gwx4, './pages/search/_room.wxml'];else __wxAppCode__['pages/search/_room.wxml'] = $gwx4( './pages/search/_room.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_scenery.wxml'] = [$gwx4, './pages/search/_scenery.wxml'];else __wxAppCode__['pages/search/_scenery.wxml'] = $gwx4( './pages/search/_scenery.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_show.wxml'] = [$gwx4, './pages/search/_show.wxml'];else __wxAppCode__['pages/search/_show.wxml'] = $gwx4( './pages/search/_show.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_tour-card.wxml'] = [$gwx4, './pages/search/_tour-card.wxml'];else __wxAppCode__['pages/search/_tour-card.wxml'] = $gwx4( './pages/search/_tour-card.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/_wish-card.wxml'] = [$gwx4, './pages/search/_wish-card.wxml'];else __wxAppCode__['pages/search/_wish-card.wxml'] = $gwx4( './pages/search/_wish-card.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/_rain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,i){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,i){var n=[],e=!0,r=!1,a=void 0;try{for(var o,h=t[Symbol.iterator]();!(e=(o=h.next()).done)&&(n.push(o.value),!i||n.length!==i);e=!0);}catch(t){r=!0,a=t}finally{try{!e&&h.return&&h.return()}finally{if(r)throw a}}return n}(t,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../../scripts/tpl");getApp();module.exports=i.extends({key:"rain",NUM:15,DURATION_MIN:3e3,DURATION_MAX:6e3,DELAY:2e3,TIMING_FUNCTION:"linear",main:0,height:0,width:0,photo_width:54,TRANSLATEX:1.3,timer:null,HASRAIN:!1,IMG_MAP:{},previousCount:0,data:{points:[],show:!0},resetedPoints:function(){this.timer&&clearTimeout(this.timer),this.timerInterval&&clearInterval(this.timerInterval);var t=this.data.points.map((function(t){return t.animation.option.transition.duration=0,t.animation.translate(0,0).rotate(t.rotate).step(),t.animationData=t.animation.export(),t}));this.setData({points:t})},queueAnimation:function(t){var i=this;if(0!==this.height&&0!==this.width&&this.HASRAIN){this.resetedPoints();var n=this.data.points.map((function(t,n){var e=n===i.NUM-1?3e3:1e3*(2*Math.random()+2);return t.animation.option.transition.duration=e,t.animation.translate(t.animation.__x,t.animation.__y).rotate(t.rotate).step(),t}));this.timer=setTimeout((function(){var e=0;t(i.dropTime),i.timerInterval=setInterval((function(){e===n.length?clearInterval(i.timerInterval):(n[e].animationData=n[e].animation.export(),i.setData({points:n,show:!0}),e++)}),3e3/i.NUM)}),this.DELAY)}},configRainAnimation:function(i,n,e,r){var a=this;if(this.DELAY=i,this.dropTime=r,n&&(n=n.filter((function(t){return t}))).length)return this.HASRAIN=Object.keys(n).length>0&&1===e,this.HASRAIN?this.getPlayAreaHeight().then((function(i){var e=t(i,2),r=e[0],o=e[1];a.height=Number(r),a.width=Number(o),a.photo_width=54*a.width/375;for(var h=[],s=0;s<a.NUM;s++){var u=s%4*(a.width/4)+a.photo_width/2,m=1.3*-a.photo_width,l=a.getRandomRotate(),c=n.length>a.NUM?s:s%n.length;h.push({left:u,top:m,animation:a.getAnimation(u,m),rotate:l,imgURL:n[c]})}a.setData({points:h})})).catch((function(t){return a.page.handleError(t)})):void this.setData({show:!1})},getAnimation:function(t,i){var n=wx.createAnimation({timingFunction:this.TIMING_FUNCTION}),e=this.height-i,r=this.getflooryRandInt(this.photo_width*this.TRANSLATEX);return((r*=Math.random()>.5?1:-1)+t+this.photo_width>this.width||r+t<0)&&(r=-r),n.__x=r,n.__y=e,n},getflooryRandInt:function(t){return Math.floor(Math.random()*t)},getRandomRotate:function(){var t="";return Math.random()>.5&&(t="-"),t+Math.floor(25*Math.random())},getRandomNumberInRange:function(t,i){return Math.random()*(i-t)+t},getPlayAreaHeight:function(){return Promise.all([this.promiseifySelector(".rain-container")]).then((function(i){var n=t(i,1)[0];return[n.height,n.width]}))},promiseifySelector:function(t){return new Promise((function(i,n){wx.createSelectorQuery().select(t).boundingClientRect((function(t){var e=t.height,r=t.width;e&&r?i({height:e,width:r}):n(null)})).exec()}))},stopAnimation:function(){this.resetedPoints()}})}();
},{isPage:false,isComponent:false,currentFile:'pages/search/_rain.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/search/scripts/shows.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,r,o){return e.map((function(e){var i=e.posterUrl,s=e.id,n=(e.cityName,e.shopName),a=e.name,c=e.showTimeDesc,p=e.tagPromotion,l=e.seatType,u=e.priceDesc,d=void 0===u?"":u,f=e.url,h=e.celebrityInfos,g=void 0===h?[]:h;e.priceDescNew=d,i&&(e.posterUrl=y.img(i,128,180));var v;if(v=f.includes("isNewPage=true")?"/pages/show/detail/v2/index?id="+s+(o?"&utm_source="+o:""):f.includes("detail/v2")?f+(o?"&utm_source="+o:""):"/pages/show/detail/index?id="+s+(o?"&utm_source="+o:""),e.pageUrl=v,e.cityshop=t(n,r),e.name=t(a,r),e.showTimeDesc=t(c,r),e.priceDesc=t(d,"元"),g&&g.length>0){for(var w=!1,x="",b=0;b<g.length;b++){var P=x+(b>0?"、":"")+g[b];if(!(m(P)<44)){w=!0;break}x=P}e.celebrityInfos=t(x+(w?"...":""),r)}switch(e.priceDescV1&&e.priceDescV1.indexOf(".")&&(e.priceDescV1=e.priceDescV1.split(".")),e.priceDescNew&&e.priceDescNew.indexOf(".")&&(e.priceDescNew=e.priceDescNew.split(".")),p){case"预售":e.tagClass="presell";break;case"即将开售":e.tagClass="soon-sale",e.tagPromotion="即将开抢";break;case"即将开抢":e.tagClass="soon-sale";break;case"演出延期":e.tagClass="show-delay";break;case"售票中":0!==l?(e.tagClass="seat-selection",e.tagPromotion="选座购票"):e.tagClass="on-sale";break;case"已售罄":e.tagClass="sold-out";break;case"演出取消":e.tagClass="show-cancel";break;case"部分延期":e.tagClass="part-delay";break;case"部分取消":e.tagClass="part-cancel";break;default:e.tagPromotion=null}return e}))}function t(e,t){if(!e)return[];var r=t.trim().split(" ").filter((function(e){return!!e}))||[];return t.trim().split(" ").map((function(e){return o(e)})).forEach((function(t){t&&(e=e.replace(new RegExp(t,"g"),(function(e){return"<text>"+e+"<text>"})))})),e.split("<text>").filter((function(e){return!!e})).map((function(e){return{text:e,isRed:-1!==r.indexOf(e)}}))||[]}function r(e,t){if(!e)return[];var r=t.trim().toLowerCase().split(" ").filter((function(e){return!!e}))||[];return t.trim().split(" ").map((function(e){return o(e)})).forEach((function(t){t&&(e=e.replace(new RegExp(t,"gi"),(function(e){return"<text>"+e+"<text>"})))})),e.split("<text>").filter((function(e){return!!e})).map((function(e){return{text:e,isRed:-1!==r.indexOf(e.toLowerCase())}}))||[]}function o(e){return e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g,"\\$&")}function i(e){return e>1e8?e=(e=Math.floor(e/=1e7)/10).toFixed(2)+"亿":e>1e4&&(e=(e=Math.floor(e/=1e3)/10).toFixed(1)+"万"),e}function s(e,r){return e.map((function(e){return e.score=0===e.sc?null:e.sc.toFixed(1),e.version=v(e.ver)||"",e.versionList=w(e.ver,2),e.versionListNew=x(e.ver,2),e.img&&(e.img=y.img(e.img,128,180)),e.nm=t(e.nm,r),e.movieShowDesc=e.pubDesc||e.showInfo||e.showTimeInfo,e.movieShowDesc=t(e.movieShowDesc,r),e.actor=t(e.act,r),e.cat=e.cat&&e.cat.replace(new RegExp(",","g"),"/")||"",e.movieTypeDesc=0===e.type?C[0].subtype[e.movieType]:C[e.type],e.subName=t(e.enm,r),e.movieAlias=e.movieAlias?e.movieAlias:"",e.enm=e.enm?e.enm:"",-1!==e.movieAlias.indexOf(r)&&-1===e.enm.indexOf(r)&&(e.subName=t("别名："+e.movieAlias,r)),e.wish=e.wish>=50?i(e.wish):"",!e.score||1!==e.showst&&2!==e.showst&&3!==e.showst&&4!==e.showst?!e.wish||e.score||1!==e.showst&&4!==e.showst?(e.scoreShow="",e.scoreShowNew=[]):(e.scoreShow=e.wish+"人想看",e.wish.toString().indexOf("万")?e.scoreShowNew=[e.wish.toString().replace("万",""),"万人想看"]:e.wish.indexOf("亿")?e.scoreShowNew=[e.wish.toString().replace("亿",""),"亿人想看"]:e.scoreShowNew=[e.wish,"人想看"]):(e.scoreShow=e.score+"分",e.scoreShowNew=[e.score,"分"]),1===e.renderStyle&&(e.crossPhotoUrls||(e.crossPhotoUrls=[]),e.crossPhotoUrls.length>0&&(e.crossPhotoUrls=e.crossPhotoUrls.map((function(e){return{type:"movie",imgUrl:e}}))),e.videoImg&&e.crossPhotoUrls.unshift({type:"video",imgUrl:e.videoImg,gotoUrl:e.videoUrl})),e}))}function n(e,r){return(e=b(e)).map((function(e){return e.nm=t(e.nm,r),e.addr=t(e.addr,r),e.resolvedDistance=t(e.resolvedDistance,r),e.sellPrice&&e.sellPrice.indexOf(".")&&(e.sellPriceNew=e.sellPrice.split(".")),e.referencePrice&&e.referencePrice.indexOf(".")&&(e.referencePriceNew=e.referencePrice.split(".")),e.tags&&e.tags.length>0&&e.tags.map((function(e){e.borderColor&&(e.borderColor=T(e.borderColor))})),e}))}function a(e,r){return e.map((function(e){var o=e.img,i=e.id,s=e.url,n=e.name,a=e.poiName,c=e.participant,p=e.duration,l=e.features;if(o&&(e.img=y.img(o,156,216)),e.pageUrl=s||"https://g.meituan.com/arche/dzbiz/biz-product-detail/play-theme-detail.html?shopid=0&productid="+i+"&source=0",e.name=t(n,r),e.poiName=t(a,r),l.length){var m=0,d=0,f=514-Math.ceil(2*u(""+(c+p),"12px PingFangSC-Regular")+18);f>0&&l.slice(0,3).map((function(e,t){(m+=Math.ceil(2*u(e,"11px PingFangSC-Regular")+24))<f&&(d=t+1)})),e.features=e.features.slice(0,d)}return e}))}function c(e,r){return e.map((function(e){var o=e.img,i=e.name,s=e.thirdCategoryName,n=void 0===s?"":s,a=e.openInfo,c=void 0===a?"":a,p=e.poiId,l=void 0===p?0:p,u=e.trip,m=e.url,h=e.minPrice;if(e.id=l,e.img=y.img(o||"https://obj.pipi.cn/festatic/common/image/74ac5a6b11f1a14bb5a614f2be6d4285.png",180,180),e.name=t(i,r),e.thirdCategoryName=t(n,r),e.openInfo=c.replace(/[\r\n]+/g," "),h){var g=f({},h);if(g&&g.priceDesc&&g.priceDesc.includes(".")){var v=g.priceDesc.split("."),w=d(v,2),x=w[0],b=w[1];g.priceDesc=x,g.decimalPriceDesc=b}e.minPriceNew=g}return 1===u&&(e.url="/pages/mt/webview?f_ci=1&url="+encodeURIComponent(S(m))),e}))}function p(e,t){return e.map((function(e){return e.image=y.img(e.image||"https://obj.pipi.cn/festatic/m-mall-fe/default.png",144,144),e.name=r(e.shopName,t),e.categoryName=r(e.shopCategoryName,t),e.deals=e.deals.map((function(e){return e.dealName=r(e.shopDealName,t),e})),e}))}function l(e,r){return e.map((function(e){return e.img=y.img(e.img,156,214),e.nm=t(e.nm,r),e.subName=t(e.enm,r),e.celebrityAlias=e.celebrityAlias?e.celebrityAlias:"",e.enm=e.enm?e.enm:"",-1!==e.celebrityAlias.indexOf(r)&&-1===e.enm.indexOf(r)&&(e.subName=t("别名："+e.celebrityAlias,r)),e}))}function u(e,t){var r=wx.createCanvasContext("search",this);return r.font=t,r.measureText(e).width}function m(e){for(var t=0,r=0;r<e.length;r++){var o=e.charCodeAt(r);o>=1&&o<=126||65376<=o&&o<=65439?t++:t+=2}return t}Object.defineProperty(exports,"__esModule",{value:!0}),exports.CLICK_SEARCH_ENTRY=exports.COUPON_STATUS=exports.EFFECT_TYPE=exports.WISH_CORD_HOT_STATUS=exports.WISH_CORD_STATUS=exports.TAB_LIST_DEFAULT=exports.META_MAP=exports.MOVIE_TYPE=void 0;var d=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var r=[],o=!0,i=!1,s=void 0;try{for(var n,a=e[Symbol.iterator]();!(o=(n=a.next()).done)&&(r.push(n.value),!t||r.length!==t);o=!0);}catch(e){i=!0,s=e}finally{try{!o&&a.return&&a.return()}finally{if(i)throw s}}return r}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},f=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e};exports.formatShows=e,exports.formatKeyword=t,exports.formatPlayKeyword=r,exports.escapeRegExp=o,exports.formatWish=i,exports.formatTourCard=function(e,r,o){var i=e||{},s=i.tourName,n=i.projectInfos,a=void 0===n?[]:n,c=i.inPreProjectInfos,p=void 0===c?[]:c;e.tourName=t(s,r),e.isShowAllProject=!1,a.forEach((function(e){e.jumpUrl=(0,h.transformShowDetailUrl)(e.jumpUrl)})),e.showProjectList=a,e.showPreProjectList=p,e.imageUrl=y.img(e.imageUrl,84,116);var l=e.showProjectList.length||0,u=e.showPreProjectList.length||0;if(!o){if(l>6&&(e.showProjectList=a.slice(0,6),l=6),l<6&&u>0){var m=6-l;u>m&&(e.showPreProjectList=p.slice(0,m),u=m)}else e.showPreProjectList=[],u=0;a.length+p.length<=6&&(e.isShowAllProject=!0)}return e},exports.formatWishCard=function(e,t){return e.headUrl=y.img(e.headUrl,120,120),e},exports.formatBrands=function(e,r){for(var o=0;o<e.length;o++)e[o].brandName=t(e[o].brandName,r);return e},exports.integratedSearch=function(e){var t=e.keyword,r=e.stype,o=e.iscorrected,i=void 0!==o&&o,s=e.offset,n=void 0===s?0:s,a=e.almtype,c=void 0===a?-1:a,p=e.limit,l=void 0===p?10:p,u=e.abStatus,m=void 0===u?0:u;return y.request().get("/mmdb/search/integrated/keyword/v1/list.json").host("api").config("key","search").query({token:y.$user.token,keyword:t,offset:n,stype:r,iscorrected:i,ci:y.$location.city?y.$location.city.id:1,gCi:y.getPropSafely("$location.locationCity.id",y,0),lng:y.$location.longitude,lat:y.$location.latitude,channelId:y.channelId,almtype:c,limit:l,abStatus:m}).clearRequestingKey(0===n).end().then((function(e){return e.body}))},exports.integratedSearchNew=function(e){var t=e.keyword,r=e.stype,o=e.iscorrected,i=void 0!==o&&o,s=e.offset,n=void 0===s?0:s,a=e.almtype,c=void 0===a?-1:a,p=e.limit,l=void 0===p?10:p,u=e.abStatus,m=void 0===u?0:u,d=e.mtAccessToken,f=void 0===d?"":d;return y.request().get("/mmdb/search/integrated/keyword/v1/list.json").host("api").config("key","search").header({mtAccessToken:f}).query({keyword:t,offset:n,stype:r,iscorrected:i,token:y.$user.token,ci:y.$location.city?y.$location.city.id:1,gCi:y.getPropSafely("$location.locationCity.id",y,0),lng:y.$location.longitude,lat:y.$location.latitude,channelId:y.channelId,almtype:c,limit:l,abStatus:m}).clearRequestingKey(0===n).end().then((function(e){return e.body}))},exports.formatMovies=s,exports.formatCinema=n,exports.formatRoom=a,exports.formatScenery=c,exports.formatPlay=p,exports.formatCelebrity=l,exports.px2rpx=function(e){return e*(750/y.systemInfoSync().windowWidth)},exports.getTextWidth=u,exports.checkByteLength=m,exports.changeTourWish=function(e,t,r,o){return y.request().post("/my/odea/tour/"+e).host("yanchuApi").header({token:y.$user.token,"content-type":"application/json"}).timeout(2e3).query({cityId:y.getPropSafely("$location.city.id",y,1),channelId:y.channelId}).send({source:2,celebrityId:t,wishCityId:r,tourId:o}).end().then((function(e){return e.body}))};var h=require("../../../scripts/show/utils"),y=getApp(),g=require("../../../scripts/movie"),v=g.version,w=g.versionList,x=g.searchVersions,b=require("../../cinema/_cinema-item").formatCinemas,P=require("../../../scripts/utils"),S=P.transformUrl,T=P.hexToRgba,C=exports.MOVIE_TYPE={0:{value:"电影",subtype:{0:"电影",1:"电视剧",2:"综艺",3:"书籍",4:"网络电影",5:"网络剧",6:"演出",7:"短剧",8:"动漫",9:"纪录片",10:"网络综艺"}},1:"影人",2:"影院",6:"演出"};exports.META_MAP={"-1":{placeholder:"找影视剧、影人、影院、演出",noWord:"没有找到相关内容",stypes_v1:[{type:0},{type:1},{type:2},{type:6},{type:10},{type:11},{type:14}]},0:{format:s,noWord:"没有找到相关电影/电视剧/综艺",stypes_v1:[{type:0}]},1:{placeholder:"找影人",noWord:"没有找到相关影人",format:l,stypes_v1:[{type:1}]},2:{placeholder:"找影院",noWord:"没有找到相关影院",format:n,stypes_v1:[{type:2}]},6:{format:e,stypes_v1:[{type:6}]},10:{placeholder:"找密室",noWord:"没有找到相关密室",format:a,stypes_v1:[{type:10}]},11:{placeholder:"找景点",noWord:"没有找到相关景点",format:c,stypes_v1:[{type:11}]},13:{placeholder:"找艺人",noWord:"没有找到相关艺人",format:function(){},stypes_v1:[{type:13}]},14:{placeholder:"找玩乐",noWord:"没有找到相关玩乐",format:p,stypes_v1:[{type:14}]}},exports.TAB_LIST_DEFAULT=[{name:"全部",stype:[{type:0},{type:1},{type:2},{type:6},{type:14},{type:11}],tabType:-1},{name:"影视综",stype:[{type:0}],tabType:0},{name:"影院",stype:[{type:2}],tabType:2},{name:"演出",stype:[{type:6}],tabType:6},{name:"休闲玩乐",stype:[{type:14}],tabType:14},{name:"景点门票",stype:[{type:11}],tabType:11},{name:"影人",stype:[{type:1}],tabType:1}],exports.WISH_CORD_STATUS={wished:1,unwished:0},exports.WISH_CORD_HOT_STATUS={hot:1,default:0},exports.EFFECT_TYPE={noDialog:1,common:2,coupon:3},exports.COUPON_STATUS={empty:0,success:1,received:2},exports.CLICK_SEARCH_ENTRY={searchBtn:1,history:2}}();
},{isPage:false,isComponent:false,currentFile:'pages/search/scripts/shows.js'});$gwx4_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_0 || [];
function gz$gwx4_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'infoShow']])
Z([3,'show-group'])
Z([[6],[[7],[3,'groupPurchase']],[3,'discValue']])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_0=true;
var x=['./pages/search/countdown_group/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_0_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',1,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/countdown_group/_index.wxml'] = [$gwx4_XC_0, './pages/search/countdown_group/_index.wxml'];else __wxAppCode__['pages/search/countdown_group/_index.wxml'] = $gwx4_XC_0( './pages/search/countdown_group/_index.wxml' );
	;__wxRoute = "pages/search/countdown_group/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/countdown_group/_index.js";define("pages/search/countdown_group/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/countdown"),i=(t=e)&&t.__esModule?t:{default:t};getApp().MovieComponent({properties:{groupPurchase:{type:Object,value:{}}},observers:{groupPurchase:function(t){var e=this.data.oldInfo;e?(t.tabIndex!==e.tabIndex||t.id!==e.id||t.currentTime!==e.currentTime||t.endTime!==e.endTime)&&(this.setData({oldInfo:t}),this.format(t)):(this.setData({oldInfo:t}),this.format(t))}},lifetimes:{detached:function(){this.clear()}},methods:{clear:function(){this.data.timerId&&(i.default.clear(this.data.timerId),this.setData({timerId:""}))},format:function(t){var e=this;this.clear();var a=t.id,r=t.tabIndex,o=t.currentTime,n=t.endTime,d="timer_group_"+r+"_"+a;this.setData({timerId:d},(function(){var t=n-o;t/1e3/60/60<24&&t>0?i.default.initObj(d,{diffTimeGroup:t},["diffTimeGroup"],(function(t){var i=t.diffTimeGroup_cd,a=void 0===i?{}:i,r=t.diffTimeGroup_over,o=a.hour,n=a.minutes,d=a.second;r?(e.clear(),e.setData({text:"",infoShow:!1})):e.setData({text:"仅剩"+o+":"+n+":"+d,infoShow:!0})})):e.setData({text:"",infoShow:!0})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/countdown_group/_index.js'});require("pages/search/countdown_group/_index.js");$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./pages/search/countdown_show/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/countdown_show/_index.wxml'] = [$gwx4_XC_1, './pages/search/countdown_show/_index.wxml'];else __wxAppCode__['pages/search/countdown_show/_index.wxml'] = $gwx4_XC_1( './pages/search/countdown_show/_index.wxml' );
	;__wxRoute = "pages/search/countdown_show/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/countdown_show/_index.js";define("pages/search/countdown_show/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/countdown"),i=(t=e)&&t.__esModule?t:{default:t};getApp().MovieComponent({properties:{countdownInfo:{type:Object,value:{}}},observers:{countdownInfo:function(t){var e=this.data.oldInfo;e?(t.tabIndex!==e.tabIndex||t.id!==e.id||t.curTime!==e.curTime||t.saleTime!==e.saleTime)&&(this.setData({oldInfo:t}),this.format(t)):(this.setData({oldInfo:t}),this.format(t))}},lifetimes:{detached:function(){this.clear()}},methods:{clear:function(){this.data.timerId&&(i.default.clear(this.data.timerId),this.setData({timerId:""}))},format:function(t){var e=this;this.clear();var a=t.id,o=t.tabIndex,s=t.curTime,r=t.saleTime,d="timer_show_"+o+"_"+a;this.setData({timerId:d},(function(){var t=r-s,a=t/1e3/60/60;a<2?i.default.initObj(d,{diffTimeShow:t},["diffTimeShow"],(function(t){var i=t.diffTimeShow_cd,o=void 0===i?{}:i,s=t.diffTimeShow_over,r=o.hour,d=o.minutes,n=o.second;s?(e.clear(),e.setData({text:""})):r<1?e.setData({text:d+":"+n+"后开抢"}):e.setData({text:Math.floor(a)+"小时后开抢"})})):a<24?e.setData({text:Math.floor(a)+"小时后开抢"}):e.setData({text:""})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/countdown_show/_index.js'});require("pages/search/countdown_show/_index.js");$gwx4_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_2 || [];
function gz$gwx4_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_2=true;
var x=['./pages/search/countdown_tour/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_2_1()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/countdown_tour/_index.wxml'] = [$gwx4_XC_2, './pages/search/countdown_tour/_index.wxml'];else __wxAppCode__['pages/search/countdown_tour/_index.wxml'] = $gwx4_XC_2( './pages/search/countdown_tour/_index.wxml' );
	;__wxRoute = "pages/search/countdown_tour/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/countdown_tour/_index.js";define("pages/search/countdown_tour/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/countdown"),i=(t=e)&&t.__esModule?t:{default:t};getApp().MovieComponent({properties:{countdownInfo:{type:Object,value:{}}},observers:{countdownInfo:function(t){var e=this.data.oldInfo;e?(t.tabIndex!==e.tabIndex||t.id!==e.id||t.curTime!==e.curTime||t.saleTime!==e.saleTime)&&(this.setData({oldInfo:t}),this.format(t)):(this.setData({oldInfo:t}),this.format(t))}},lifetimes:{detached:function(){this.clear()}},methods:{clear:function(){this.data.timerId&&(i.default.clear(this.data.timerId),this.setData({timerId:""}))},format:function(t){var e=this;this.clear();var a=t.id,o=t.tabIndex,r=t.curTime,s=t.saleTime,d="timer_tour_"+o+"_"+a;this.setData({timerId:d},(function(){var t=s-r;t/1e3/60/60<24?i.default.initObj(d,{diffTimeTour:t},["diffTimeTour"],(function(t){var i=t.diffTimeTour_cd,a=void 0===i?{}:i,o=t.diffTimeTour_over,r=a.hour,s=a.minutes,d=a.second;o?(e.clear(),e.setData({text:""})):e.setData({text:r+":"+s+":"+d})})):e.setData({text:""})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/countdown_tour/_index.js'});require("pages/search/countdown_tour/_index.js");$gwx4_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_3 || [];
function gz$gwx4_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-view'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,6]],[[7],[3,'tourCard']]])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'tourCard']]],[[8],'isShowAllTour',[[7],[3,'isShowAllTour']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'WISH_CORD_STATUS',[[7],[3,'WISH_CORD_STATUS']]]],[[8],'WISH_CORD_HOT_STATUS',[[7],[3,'WISH_CORD_HOT_STATUS']]]])
Z([3,'tour-card'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'tapItem'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'stype']])
Z([[2,'==='],[[7],[3,'type']],[1,0]])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'keyword',[[7],[3,'keyword']]]])
Z([3,'movie'])
Z([[2,'==='],[[7],[3,'type']],[1,2]])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'isRedName',[1,true]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'index',[[7],[3,'index']]]],[[8],'movieId',[[7],[3,'movieId']]]])
Z([3,'cinema'])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]])
Z([3,'celebrity'])
Z([[2,'==='],[[7],[3,'type']],[1,6]])
Z(z[18])
Z([3,'show'])
Z([[2,'==='],[[7],[3,'type']],[1,10]])
Z(z[18])
Z([3,'room'])
Z([[2,'==='],[[7],[3,'type']],[1,11]])
Z(z[18])
Z([3,'scenery'])
Z([[2,'==='],[[7],[3,'type']],[1,14]])
Z(z[18])
Z([3,'play'])
Z([[2,'!'],[[7],[3,'isServerSideLogin']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_3=true;
var x=['./pages/search/detail.wxml','/pages/cinema/_cinema-item.wxml','./_celebrity.wxml','./_movie.wxml','./_show.wxml','./_room.wxml','./_scenery.wxml','./_play.wxml','./_tour-card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_3_1()
var lY=e_[x[0]].i
var aZ=e_[x[0]].j
_ai(lY,x[1],e_,x[0],1,1)
_ai(lY,x[2],e_,x[0],1,48)
_ai(lY,x[3],e_,x[0],1,81)
_ai(lY,x[4],e_,x[0],1,110)
_ai(lY,x[5],e_,x[0],1,138)
_ai(lY,x[6],e_,x[0],1,166)
_ai(lY,x[7],e_,x[0],1,197)
_ai(lY,x[8],e_,x[0],1,225)
var e2=_n('view')
_rz(z,e2,'class',0,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,1,e,s,gg)){b3.wxVkey=1
var o4=_v()
_(b3,o4)
var x5=_oz(z,3,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,356)
}
var c8=_v()
_(e2,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'view',['bindtap',7,'data-id',1,'data-index',2,'data-stype',3],[],cAB,o0,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,11,cAB,o0,gg)){tEB.wxVkey=1
var cLB=_v()
_(tEB,cLB)
var hMB=_oz(z,13,cAB,o0,gg)
var oNB=_gd(x[0],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,12,cAB,o0,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[0],1,682)
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,14,cAB,o0,gg)){eFB.wxVkey=1
var oPB=_v()
_(eFB,oPB)
var lQB=_oz(z,16,cAB,o0,gg)
var aRB=_gd(x[0],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,15,cAB,o0,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[0],1,775)
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,17,cAB,o0,gg)){bGB.wxVkey=1
var eTB=_v()
_(bGB,eTB)
var bUB=_oz(z,19,cAB,o0,gg)
var oVB=_gd(x[0],bUB,e_,d_)
if(oVB){
var xWB=_1z(z,18,cAB,o0,gg) || {}
var cur_globalf=gg.f
eTB.wxXCkey=3
oVB(xWB,xWB,eTB,gg)
gg.f=cur_globalf
}
else _w(bUB,x[0],1,886)
}
var oHB=_v()
_(aDB,oHB)
if(_oz(z,20,cAB,o0,gg)){oHB.wxVkey=1
var oXB=_v()
_(oHB,oXB)
var fYB=_oz(z,22,cAB,o0,gg)
var cZB=_gd(x[0],fYB,e_,d_)
if(cZB){
var h1B=_1z(z,21,cAB,o0,gg) || {}
var cur_globalf=gg.f
oXB.wxXCkey=3
cZB(h1B,h1B,oXB,gg)
gg.f=cur_globalf
}
else _w(fYB,x[0],1,974)
}
var xIB=_v()
_(aDB,xIB)
if(_oz(z,23,cAB,o0,gg)){xIB.wxVkey=1
var o2B=_v()
_(xIB,o2B)
var c3B=_oz(z,25,cAB,o0,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,24,cAB,o0,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],1,1058)
}
var oJB=_v()
_(aDB,oJB)
if(_oz(z,26,cAB,o0,gg)){oJB.wxVkey=1
var a6B=_v()
_(oJB,a6B)
var t7B=_oz(z,28,cAB,o0,gg)
var e8B=_gd(x[0],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,27,cAB,o0,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[0],1,1142)
}
var fKB=_v()
_(aDB,fKB)
if(_oz(z,29,cAB,o0,gg)){fKB.wxVkey=1
var o0B=_v()
_(fKB,o0B)
var xAC=_oz(z,31,cAB,o0,gg)
var oBC=_gd(x[0],xAC,e_,d_)
if(oBC){
var fCC=_1z(z,30,cAB,o0,gg) || {}
var cur_globalf=gg.f
o0B.wxXCkey=3
oBC(fCC,fCC,o0B,gg)
gg.f=cur_globalf
}
else _w(xAC,x[0],1,1229)
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
fKB.wxXCkey=1
_(oBB,aDB)
return oBB
}
c8.wxXCkey=2
_2z(z,5,h9,e,s,gg,c8,'item','index','index')
b3.wxXCkey=1
_(r,e2)
var t1=_v()
_(r,t1)
if(_oz(z,32,e,s,gg)){t1.wxVkey=1
}
_ic(x[9],e_,x[0],e,s,r,gg);
t1.wxXCkey=1
lY.pop()
lY.pop()
lY.pop()
lY.pop()
lY.pop()
lY.pop()
lY.pop()
lY.pop()
aZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6],x[7],x[8]],ic:[x[9]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/detail.wxml'] = [$gwx4_XC_3, './pages/search/detail.wxml'];else __wxAppCode__['pages/search/detail.wxml'] = $gwx4_XC_3( './pages/search/detail.wxml' );
	;__wxRoute = "pages/search/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/detail.js";define("pages/search/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},e=getApp(),i=require("./scripts/shows"),o=i.META_MAP,r=i.WISH_CORD_STATUS,s=i.WISH_CORD_HOT_STATUS,n=i.formatTourCard,a=i.integratedSearch,c=i.changeTourWish,u=require("../../scripts/user-task/utils"),d=u.userClick,h=u.userTaskTypeList,l=require("../../scripts/movie").movieWish,f=require("../../scripts/utils").compareVersion,p=require("../../scripts/show/activity");e.MoviePage({val_cid:"c_movie_9khnocc9",data:{WISH_CORD_STATUS:r,WISH_CORD_HOT_STATUS:s,list:[],offset:0,total:0,hasMore:!0,isServerSideLogin:!0,isShowAllTour:!1},onLoad:function(i){var o=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function o(r,s){try{var n=e[r](s),a=n.value}catch(t){return void i(t)}if(!n.done)return Promise.resolve(a).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(a)}("next")}))}}(regeneratorRuntime.mark((function r(){return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(o.setData(t({},i,{type:Number(i.type)})),wx.setNavigationBarTitle({title:10==i.type?"密室":11==i.type?"景点门票":14==i.type?"玩乐团购":"电影演出玩乐"}),o.loadFont(),!i.cityId||!i.cityName){r.next=8;break}i.cityId=Number(i.cityId),i.cityId&&e.models.location.changeCity({id:i.cityId,nm:i.cityName}),r.next=12;break;case 8:if((e.models.location.get()||{}).city){r.next=12;break}return r.next=12,e.models.location.fetch().then((function(t){t.locationCity&&e.models.location.changeCity(t.locationCity)})).catch((function(){}));case 12:o.onReachBottom();case 13:case"end":return r.stop()}}),r,o)})))()},onShow:function(){this.emitLogin&&this.onReachBottom()},onReachBottom:function(){var t=this,e=this.data,i=e.keyword,r=e.offset,s=e.list,c=e.type,u=e.searchId,d=e.total,h=e.isServerSideLogin,l=e.isShowAllTour;if(!this.emitLogin){if(d>0&&d<10)return;if(10===c&&!h)return void this.guideToLogin();if(s.length>0&&s.length>=d)return}a({keyword:i,stype:o[c].stypes_v1,offset:r,limit:10}).then((function(e){var a=e.data.length?e.data[0]:{},d=!0;if(10===c&&((d=Boolean(e.loginStatus))||t.stats("view","b_movie_6svoouq6_mv")),6===c){var h=(a||{}).extraInfo;if(h&&h.tourCard){var f=n(h.tourCard,i,l);l||(l=f.isShowAllProject),t.setData({tourCard:f,isShowAllTour:l})}}var p=a.list.length,y=o[c].format(a.list,i,6==c&&"wxwallet_search");t.emitLogin?t.emitLogin=!1:y=s.concat(y),t.setData({list:y,offset:r+10,hasMore:p,total:a.total,isServerSideLogin:d},(function(){t.viewReport()})),t.stats("view","b_de5dm2q1",{keyword:i,correction:e.correctionV2,correction_type:e.correctionTypeV2,stype:e.buriedPoint?e.buriedPoint.requestStypes:[],request_stypes:e.buriedPoint?e.buriedPoint.requestStypes:[],return_list:e.buriedPoint?e.buriedPoint.returnList:[],page_no:Math.floor(y.length/20),custom:{search_id:u,correction:e.correctionV2,correction_type:e.correctionTypeV2}})})).catch(this.handleError)},guideToLogin:function(){this.emitLogin=!0,this.goToLogin({currentTarget:{dataset:{}}}),this.setData({offset:0})},loadFont:function(){f(e.systemInfoSync().SDKVersion||"1.9.9","2.1.0")>=0&&wx.loadFontFace({family:"MaoYanHeiTi-H1-H1",source:'url("https://obj.pipi.cn/festatic/common/media/1664353112901-MaoYanHeiTi-H1.otf")'})},jumpBefore:function(t){var i=t.currentTarget.dataset.url;e.$user&&e.$user.token?e.goto(i):this.goToLogin(t)},tapItem:function(t){var e=this.data,i=e.keyword,o=e.searchId,r=t.currentTarget.dataset,s=r.id,n=r.index,a=r.stype,c=this.data.type;this.stats("b_90bp6wbt",{keyword:i,custom:{id:s,stype:a,style:a,search_id:o,item_id:s,position:n,all_position:n}}),this.setTag("movie",function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},this.val_cid,{bid:"b_9rd2o0ep",keyword:i,position:n,stype:a,style:a,id:s})),this.stats("b_9rd2o0ep",{keyword:i,custom:{id:s,stype:a,style:a,search_id:o,item_id:s,position:n,all_position:n}});var u={type:c=h[c]};switch(c){case 1:u.movieId=s;break;case 5:u.celebrityId=s;break;case 10:u.showProjectId=s}d(u)},toggleWishFromComing:function(t){var i=this,o=t.currentTarget.dataset,r=o.wishst,s=o.movieid,n=o.index,a=o.showst,c=this.data.list;e.checkLogin({warn:"添加想看前请先登录",success:function(){var t={userId:e.$user.id,token:e.$user.token,type:1^r,business:2,clientType:"touch"},o=t.type?"已标记想看":"已取消想看";l({method:t.type?"post":"delete",movieId:s,type:t.type,showst:a,bid:"b_movie_6t1uwdyu_mc"}).then((function(e){if((e.data||{}).id===s){var r=c[n];r.wishst=t.type,t.type?r.wish++:r.wish--,i.setData({list:i.data.list}),wx.hideToast(),wx.showToast({title:o,icon:"success",duration:1e3})}})).catch((function(t){i.handleError(t)}))}})},onActorClick:function(t){var e=t.currentTarget.dataset.url;e&&p.jumpPageOrWeb(e)},onOtherCityClick:function(t){var i=t.currentTarget.dataset.url;e.$user&&e.$user.token?p.jumpPageOrWeb(i):this.goToLogin({currentTarget:{dataset:{}}})},onShowAllProjectClick:function(t){var e=this.data.tourCard;e.showProjectList=e.projectInfos,this.setData({tourCard:e,isShowAllTour:!0})},onAddWishClick:function(t){var i=this,o=this.data.tourCard,s=t.currentTarget.dataset,n=s.celebrity_id,a=s.wish_status,u=s.ci,d=s.index;if(e.$user&&e.$user.token){var h=a===r.wished?"cancelWish":"addWish";c(h,n,u).then((function(t){if((t||{}).success){var e=a===r.wished?r.unwished:r.wished;o.showPreProjectList[d].wishStatus=e,e===r.wished&&i.toast("想看成功，已为您反馈心愿",1500),i.setData({tourCard:o})}else i.reportError({res:t,message:"大搜二级页 巡演卡片 "+h+" 想看接口异常"}),a===r.unwished&&i.toast("想看失败，请稍后再试",1500)})).catch((function(t){i.reportError({err:t,message:"大搜二级页 巡演卡片 "+h+" 想看接口异常"}),a===r.unwished&&i.toast("想看失败，请稍后再试",1500)}))}else this.goToLogin(t)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/search/detail.js'});require("pages/search/detail.js");$gwx4_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_4 || [];
function gz$gwx4_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'abTest']]])
Z([1,false])
Z([3,'customsearch-old'])
Z([3,'搜索'])
Z([1,true])
Z([3,'forceStopRain'])
Z([3,'header-search'])
Z([[7],[3,'keyword']])
Z([3,'onScrollView'])
Z([3,'main-body'])
Z([a,[3,'top: '],[[7],[3,'scrollViewTop']],[3,'rpx; height: calc(100vh - '],[[7],[3,'scrollViewTop']],[3,'rpx)']])
Z([[7],[3,'showSuggestion']])
Z([3,'suggestion-container'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,0]],[[2,'>'],[[6],[[6],[[7],[3,'history']],[1,0]],[3,'length']],[1,0]]])
Z([3,'historyItem'])
Z([[2,'?:'],[[7],[3,'isDeleteHistory']],[[7],[3,'delHistory']],[[7],[3,'history']]])
Z([3,'index'])
Z([3,'itemIndex'])
Z([[7],[3,'historyItem']])
Z([3,'*this'])
Z([[2,'||'],[[2,'||'],[[7],[3,'isDeleteHistory']],[[2,'!'],[[7],[3,'historyCollapsed']]]],[[2,'&&'],[[7],[3,'historyCollapsed']],[[2,'<='],[[7],[3,'index']],[1,1]]]])
Z([[2,'||'],[[7],[3,'isDeleteHistory']],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'historyCollapsed']],[[2,'==='],[[7],[3,'index']],[1,1]]],[[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,2]]],[[2,'==='],[[7],[3,'itemIndex']],[[2,'-'],[[6],[[7],[3,'historyItem']],[3,'length']],[1,1]]]],[[7],[3,'isLine2HideLastItem']]]]])
Z([3,'tapToSearch'])
Z([3,'history-item'])
Z([[7],[3,'item']])
Z([[7],[3,'isDeleteHistory']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isDeleteHistory']]],[[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'historyCollapsed']]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'history']],[3,'length']],[1,1]]]],[[2,'&&'],[[2,'&&'],[[7],[3,'historyCollapsed']],[[2,'==='],[[7],[3,'index']],[1,1]]],[[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,2]]]]],[[2,'==='],[[7],[3,'itemIndex']],[[2,'-'],[[6],[[7],[3,'historyItem']],[3,'length']],[1,1]]]])
Z([[2,'&&'],[[7],[3,'notificationData']],[[6],[[7],[3,'notificationData']],[3,'notification']]])
Z([3,'clickNotification'])
Z([3,'notification-wrapper scroll-view-stats'])
Z([[8],'bid',[1,'b_movie_7jt0eumc_mc']])
Z([3,'b_movie_7jt0eumc_mc'])
Z([3,'b_movie_7jt0eumc_mv'])
Z([[6],[[7],[3,'notificationData']],[3,'schema']])
Z([[6],[[7],[3,'notificationData']],[3,'guideContent']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hideBannerAdvert']]],[[7],[3,'bannerAdvertData']]])
Z([3,'clickBannerAdvert'])
Z([3,'banner-advert-img'])
Z([[6],[[7],[3,'bannerAdvertData']],[3,'image']])
Z([[6],[[7],[3,'bannerAdvertData']],[3,'showAdLabel']])
Z([3,'viewReport'])
Z([3,'hot-search-wrapper scroll-view-stats'])
Z([3,'b_movie_1vby3ii4_mv'])
Z([3,'hot-search-wrapper'])
Z(z[1])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'hotSearchData']],[3,'nationwideRanking']],[[6],[[6],[[7],[3,'hotSearchData']],[3,'nationwideRanking']],[3,'hotSearchList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'hotSearchData']],[3,'nationwideRanking']],[3,'hotSearchList']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'hotSearchData']],[3,'nationwideRanking']],[3,'hotSearchList']])
Z(z[16])
Z([3,'clickHotRanking'])
Z([3,'ranking-item scroll-view-stats'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'bid',[1,'b_movie_tanl91fe_mc']],[[8],'index',[[7],[3,'index']]]],[[8],'bu_id',[[6],[[7],[3,'item']],[3,'businessType']]]],[[8],'id',[[6],[[7],[3,'item']],[3,'businessId']]]],[[8],'name',[[6],[[7],[3,'item']],[3,'word']]]],[[8],'stype',[1,0]]])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z([3,'b_movie_tanl91fe_mc'])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'bu_id',[[6],[[7],[3,'item']],[3,'businessType']]]],[[8],'custom',[[9],[[9],[[8],'id',[[6],[[7],[3,'item']],[3,'businessId']]],[[8],'name',[[6],[[7],[3,'item']],[3,'word']]]],[[8],'stype',[1,0]]]]])
Z([3,'b_movie_tanl91fe_mv'])
Z([[2,'+'],[1,'nationwide-ranking-item'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'hotSearchData']],[3,'cityRanking']],[[6],[[6],[[7],[3,'hotSearchData']],[3,'cityRanking']],[3,'hotSearchList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'hotSearchData']],[3,'cityRanking']],[3,'hotSearchList']],[3,'length']],[1,0]]])
Z([[6],[[6],[[7],[3,'hotSearchData']],[3,'cityRanking']],[3,'hotSearchList']])
Z(z[16])
Z(z[48])
Z(z[49])
Z([[9],[[9],[[9],[[9],[[9],[[8],'bid',[1,'b_movie_tanl91fe_mc']],[[8],'index',[[7],[3,'index']]]],[[8],'bu_id',[[6],[[7],[3,'item']],[3,'businessType']]]],[[8],'id',[[6],[[7],[3,'item']],[3,'businessId']]]],[[8],'name',[[6],[[7],[3,'item']],[3,'word']]]],[[8],'stype',[1,1]]])
Z(z[51])
Z(z[52])
Z([[9],[[9],[[8],'index',[[7],[3,'index']]],[[8],'bu_id',[[6],[[7],[3,'item']],[3,'businessType']]]],[[8],'custom',[[9],[[9],[[8],'id',[[6],[[7],[3,'item']],[3,'businessId']]],[[8],'name',[[6],[[7],[3,'item']],[3,'word']]]],[[8],'stype',[1,1]]]]])
Z(z[54])
Z([[2,'+'],[1,'city-ranking-item'],[[7],[3,'index']]])
Z(z[56])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'hotSearchData']],[3,'wishRanking']],[[6],[[6],[[7],[3,'hotSearchData']],[3,'wishRanking']],[3,'movieList']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'hotSearchData']],[3,'wishRanking']],[3,'movieList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'hotSearchData']],[3,'introduction']],[[6],[[6],[[7],[3,'hotSearchData']],[3,'introduction']],[3,'title']]])
Z([[2,'&&'],[[7],[3,'correctionV2']],[[2,'==='],[[7],[3,'correctionTypeV2']],[1,1]]])
Z([[2,'&&'],[[7],[3,'correctionV2']],[[2,'==='],[[7],[3,'correctionTypeV2']],[1,2]]])
Z([[2,'&&'],[[6],[[7],[3,'intent']],[3,'intentPrompt']],[[2,'==='],[[6],[[7],[3,'intent']],[3,'styleType']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'intent']],[3,'intentPrompt']],[[2,'==='],[[6],[[7],[3,'intent']],[3,'styleType']],[1,1]]])
Z([3,'resultIndex'])
Z([3,'result'])
Z([[7],[3,'results']])
Z(z[75])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,0]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]])
Z([3,'search-result scroll-view-stats'])
Z([3,'b_movie_8n5n2c0v_mv'])
Z([[9],[[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'index',[[7],[3,'resultIndex']]]],[[8],'custom',[[9],[[8],'style',[[6],[[7],[3,'result']],[3,'stype']]],[[8],'stype',[[6],[[7],[3,'result']],[3,'stype']]]]]])
Z([[2,'==='],[[7],[3,'type']],[[2,'-'],[1,1]]])
Z([[6],[[7],[3,'result']],[3,'list']])
Z(z[16])
Z([3,'tapItem'])
Z([3,'item-line'])
Z([[7],[3,'index']])
Z(z[24])
Z([[7],[3,'resultIndex']])
Z([[6],[[7],[3,'item']],[3,'stype']])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'isLogin',[[7],[3,'isLogin']]]])
Z([3,'movie'])
Z([[2,'>='],[[6],[[7],[3,'result']],[3,'total']],[1,2]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,1]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[16])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]])
Z([3,'celebrity'])
Z(z[94])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,2]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[16])
Z(z[86])
Z([3,'item-line scroll-view-stats'])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z([3,'b_movie_mgmg4x49_mv'])
Z([[9],[[9],[[8],'cinemaid',[[6],[[7],[3,'item']],[3,'id']]],[[8],'index',[[7],[3,'index']]]],[[8],'custom',[[8],'activity_name',[[2,'?:'],[[6],[[7],[3,'item']],[3,'vipTag']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'coupon']],[1,'card\x26package'],[1,'card']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'coupon']],[1,'package'],[1,'']]]]]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'noline',[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']],[1,1]]]]],[[8],'isRedName',[1,true]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'tagImgShow',[[7],[3,'tagImgShow']]]],[[8],'index',[[7],[3,'index']]]],[[8],'movieId',[[7],[3,'movieId']]]])
Z([3,'cinema'])
Z(z[94])
Z([[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,6]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'result']],[3,'extraInfo']],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'tourCard']]],[[2,'!'],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']]]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'tourCard']]],[[8],'resultIndex',[[7],[3,'resultIndex']]]],[[8],'isShowAllTour',[[7],[3,'isShowAllTour']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'WISH_CORD_STATUS',[[7],[3,'WISH_CORD_STATUS']]]],[[8],'WISH_CORD_HOT_STATUS',[[7],[3,'WISH_CORD_HOT_STATUS']]]])
Z([3,'tour-card'])
Z([[2,'&&'],[[6],[[7],[3,'result']],[3,'extraInfo']],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']]])
Z([[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']]],[[8],'resultIndex',[[7],[3,'resultIndex']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'WISH_CORD_STATUS',[[7],[3,'WISH_CORD_STATUS']]]],[[8],'WISH_CORD_HOT_STATUS',[[7],[3,'WISH_CORD_HOT_STATUS']]]])
Z([3,'wish-card'])
Z(z[84])
Z(z[16])
Z([[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[108])
Z([3,'show'])
Z([[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']]])
Z([[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'celebrityInfo']])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'result']],[3,'extraInfo']],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'celebrityInfo']]],[[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'celebrityInfo']],[3,'length']]])
Z(z[86])
Z([a,[3,'item-line '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'top-line'],[1,'']]])
Z(z[88])
Z(z[4])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[6],[[7],[3,'item']],[3,'celebrityId']]]])
Z(z[90])
Z(z[91])
Z(z[108])
Z([3,'actor'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,14]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]],[[6],[[7],[3,'result']],[3,'list']]],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[16])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[108])
Z([3,'play'])
Z([[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,3]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,10]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]],[[6],[[7],[3,'result']],[3,'list']]],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[16])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z([[6],[[7],[3,'item']],[3,'type']])
Z(z[108])
Z([3,'room'])
Z(z[179])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,11]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]],[[6],[[7],[3,'result']],[3,'list']]],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']]])
Z(z[80])
Z(z[81])
Z(z[82])
Z(z[83])
Z(z[84])
Z(z[16])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[192])
Z(z[108])
Z([3,'scenery'])
Z(z[179])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasResults']]],[[7],[3,'keyword']]])
Z([3,'display: flex; flex-direction: column'])
Z(z[4])
Z([3,'customsearch-new'])
Z(z[3])
Z(z[4])
Z([3,'main-top main-top-abtest'])
Z(z[11])
Z(z[12])
Z([3,'min-height: 100vh'])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[1])
Z(z[45])
Z(z[46])
Z(z[16])
Z(z[48])
Z(z[49])
Z(z[50])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[57])
Z(z[58])
Z(z[16])
Z(z[48])
Z(z[49])
Z(z[62])
Z(z[51])
Z(z[52])
Z(z[65])
Z(z[54])
Z(z[67])
Z(z[56])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[72])
Z(z[73])
Z(z[74])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'tabArr']],[[2,'>'],[[6],[[7],[3,'tabArr']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'showSuggestion']]]])
Z([3,'tabScroll'])
Z([3,'scroll-box'])
Z([[7],[3,'scrollLeft']])
Z([3,'true'])
Z(z[1])
Z(z[16])
Z([[7],[3,'tabArr']])
Z(z[16])
Z([3,'clickTab'])
Z([a,[3,'swiper-tab-item scroll-view-stats head-item'],z[88],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'activeTab']],[[7],[3,'index']]],[1,'item-active'],[1,'']]])
Z(z[88])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[6],[[7],[3,'item']],[3,'tabType']])
Z([3,'b_movie_ub76qbno_mc'])
Z([[9],[[8],'type',[[6],[[7],[3,'item']],[3,'name']]],[[8],'custom',[[9],[[8],'type',[[6],[[7],[3,'item']],[3,'name']]],[[8],'tab_id',[[6],[[7],[3,'item']],[3,'tabType']]]]]])
Z([3,'b_movie_3e1qs0tm_mv'])
Z([a,[3,'search-tab-'],z[296]])
Z([a,[3,'tab-'],z[88]])
Z(z[296])
Z([3,'tabIndex'])
Z([3,'tab'])
Z(z[291])
Z(z[304])
Z([[2,'!'],[[7],[3,'showSuggestion']]])
Z(z[8])
Z([3,'onScrollToLower'])
Z([a,[3,'main-body main-body-abtest '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[[7],[3,'tabIndex']]],[1,''],[1,'hide']]])
Z([3,'300'])
Z([a,z[10][1],z[10][2],z[10][3],z[10][2],z[10][5]])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[[2,'-'],[1,1]]])
Z(z[75])
Z(z[76])
Z([[6],[[7],[3,'tab']],[3,'results']])
Z(z[75])
Z(z[79])
Z([3,'search-result search-result-abtest scroll-view-stats'])
Z(z[81])
Z([a,[[7],[3,'tabIndex']],[3,'-movie']])
Z(z[82])
Z(z[84])
Z(z[16])
Z([3,'tapItemNew'])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'renderStyle']],[1,1]])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'isLogin',[[7],[3,'isLogin']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z([3,'movie-abtest-aliencard'])
Z(z[333])
Z([3,'movie-abtest'])
Z(z[179])
Z(z[95])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-celebrity']])
Z(z[82])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z([3,'celebrity-abtest'])
Z([[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,1]])
Z(z[111])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-cinema']])
Z(z[82])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[119])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[124])
Z(z[125])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'noline',[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']],[1,1]]]]],[[8],'isRedName',[1,true]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'tagImgShow',[[7],[3,'tagImgShow']]]],[[8],'index',[[7],[3,'index']]]],[[8],'movieId',[[7],[3,'movieId']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z([3,'cinema-abtest'])
Z(z[179])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,6]],[[6],[[7],[3,'result']],[3,'extraInfo']]],[[2,'||'],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'tourCard']]]])
Z(z[320])
Z([[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']]],[[8],'resultIndex',[[7],[3,'resultIndex']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'WISH_CORD_STATUS',[[7],[3,'WISH_CORD_STATUS']]]],[[8],'WISH_CORD_HOT_STATUS',[[7],[3,'WISH_CORD_HOT_STATUS']]]],[[8],'abTest',[[7],[3,'abTest']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z(z[139])
Z([[2,'&&'],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'tourCard']],[[2,'!'],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'wishCard']]]])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'tourCard']]],[[8],'resultIndex',[[7],[3,'resultIndex']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'WISH_CORD_STATUS',[[7],[3,'WISH_CORD_STATUS']]]],[[8],'WISH_CORD_HOT_STATUS',[[7],[3,'WISH_CORD_HOT_STATUS']]]],[[8],'abTest',[[7],[3,'abTest']]]],[[8],'isShowAllTour',[[6],[[7],[3,'tab']],[3,'isShowAllTour']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z(z[136])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,6]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-show']])
Z(z[82])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[351])
Z([3,'show-abtest'])
Z(z[179])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,6]],[[6],[[7],[3,'result']],[3,'extraInfo']]],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'celebrityInfo']]],[[2,'>'],[[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'celebrityInfo']],[3,'length']],[1,0]]])
Z(z[152])
Z(z[16])
Z(z[326])
Z([a,z[156][1],z[156][2]])
Z(z[88])
Z(z[159])
Z(z[90])
Z(z[91])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'keyword',[[7],[3,'keyword']]]],[[8],'abTest',[[7],[3,'abTest']]]],[[8],'tabIndex',[[7],[3,'tabIndex']]]])
Z(z[163])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,6]],[[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'brand']],[3,'list']]],[[2,'>'],[[6],[[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'brand']],[3,'list']],[3,'length']],[1,0]]])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-brand']])
Z([[9],[[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'index',[[7],[3,'resultIndex']]]],[[8],'custom',[[9],[[8],'style',[1,15]],[[8],'stype',[1,15]]]]])
Z([[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'brand']],[3,'list']])
Z(z[16])
Z(z[326])
Z([a,z[156][1],z[156][2]])
Z(z[88])
Z([[9],[[10],[[7],[3,'item']]],[[8],'id',[[6],[[7],[3,'item']],[3,'id']]]])
Z(z[90])
Z(z[91])
Z(z[351])
Z([3,'brand'])
Z([[6],[[6],[[6],[[7],[3,'result']],[3,'extraInfo']],[3,'brand']],[3,'hasMore']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,14]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]],[[6],[[7],[3,'result']],[3,'list']]],[[2,'>'],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']],[1,0]]])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-play']])
Z(z[82])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[333])
Z([3,'play-abtest'])
Z(z[179])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'result']],[3,'type']],[1,11]],[[2,'>'],[[6],[[7],[3,'result']],[3,'total']],[1,0]]],[[6],[[7],[3,'result']],[3,'list']]],[[2,'>'],[[6],[[6],[[7],[3,'result']],[3,'list']],[3,'length']],[1,0]]])
Z(z[320])
Z(z[81])
Z([a,z[322][1],[3,'-scenery']])
Z(z[82])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[192])
Z(z[351])
Z([3,'scenery-abtest'])
Z(z[179])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,0]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[79])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[332])
Z(z[333])
Z(z[334])
Z(z[333])
Z(z[336])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,2]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[111])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[119])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[124])
Z(z[125])
Z(z[369])
Z(z[370])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,6]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[372])
Z(z[320])
Z(z[374])
Z(z[375])
Z(z[139])
Z(z[377])
Z(z[378])
Z(z[136])
Z(z[396])
Z(z[152])
Z(z[16])
Z(z[326])
Z([a,z[156][1],z[156][2]])
Z(z[88])
Z(z[159])
Z(z[90])
Z(z[91])
Z(z[405])
Z(z[163])
Z(z[407])
Z(z[320])
Z(z[81])
Z([a,z[322][1],z[410][2]])
Z(z[411])
Z(z[412])
Z(z[16])
Z(z[326])
Z([a,z[156][1],z[156][2]])
Z(z[88])
Z(z[417])
Z(z[90])
Z(z[91])
Z(z[351])
Z(z[421])
Z(z[422])
Z(z[380])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[351])
Z(z[394])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,14]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[164])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[333])
Z(z[437])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLogin']]],[[2,'>'],[[6],[[6],[[7],[3,'tab']],[3,'results']],[3,'length']],[1,0]]])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,11]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[196])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[192])
Z(z[351])
Z(z[453])
Z([[2,'==='],[[6],[[7],[3,'tab']],[3,'tabType']],[1,1]])
Z(z[75])
Z(z[76])
Z(z[317])
Z(z[75])
Z(z[95])
Z(z[84])
Z(z[16])
Z(z[326])
Z(z[87])
Z(z[88])
Z(z[24])
Z(z[90])
Z(z[91])
Z(z[351])
Z(z[352])
Z([[2,'&&'],[[6],[[6],[[7],[3,'tabArr']],[[7],[3,'activeTab']]],[3,'isResultEmpty']],[[7],[3,'keyword']]])
Z([3,'closeCouponDialog'])
Z([3,'search-modal-body'])
Z([3,'search-modal-layer'])
Z([3,'searchAnimationDialog'])
Z(z[1])
Z([3,'body'])
Z([3,'doNothing'])
Z([3,'dialog-content'])
Z([[2,'==='],[[7],[3,'effectType']],[[6],[[7],[3,'EFFECT_TYPE']],[3,'coupon']]])
Z([[10],[[7],[3,'couponInfo']]])
Z([3,'coupon'])
Z([[2,'==='],[[7],[3,'effectType']],[[6],[[7],[3,'EFFECT_TYPE']],[3,'common']]])
Z([[7],[3,'showRain']])
Z([[9],[[10],[[7],[3,'rain']]],[[8],'clickRainEle',[[7],[3,'clickRainEle']]]])
Z([3,'rain'])
Z([[7],[3,'showHotSearchRuleDialog']])
Z([3,'handleHotSearchRuleDialog'])
Z([3,'hot-search-rule-dialog'])
Z(z[599])
Z([3,'hot-search-rule-inner'])
Z([[7],[3,'showHotSearchRulePlaceholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_4=true;
var x=['./pages/search/index.wxml','/pages/cinema/_cinema-item.wxml','./_celebrity.wxml','./_cinema-abtest.wxml','./_movie.wxml','./_show.wxml','./_room.wxml','./_scenery.wxml','./_coupon.wxml','./_rain.wxml','./_actor.wxml','./_brand.wxml','./_play.wxml','./_tour-card.wxml','./_wish-card.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_4_1()
var hEC=e_[x[0]].i
var oFC=e_[x[0]].j
_ai(hEC,x[1],e_,x[0],1,1)
_ai(hEC,x[2],e_,x[0],1,48)
_ai(hEC,x[3],e_,x[0],1,81)
_ai(hEC,x[4],e_,x[0],1,118)
_ai(hEC,x[5],e_,x[0],1,147)
_ai(hEC,x[6],e_,x[0],1,175)
_ai(hEC,x[7],e_,x[0],1,203)
_ai(hEC,x[8],e_,x[0],1,234)
_ai(hEC,x[9],e_,x[0],1,264)
_ai(hEC,x[10],e_,x[0],1,292)
_ai(hEC,x[11],e_,x[0],1,321)
_ai(hEC,x[12],e_,x[0],1,350)
_ai(hEC,x[13],e_,x[0],1,378)
_ai(hEC,x[14],e_,x[0],1,411)
var cGC=_v()
_(r,cGC)
if(_oz(z,0,e,s,gg)){cGC.wxVkey=1
var aJC=_mz(z,'customnavigation',['abTest',1,'id',1,'navigationText',2,'showBackImage',3],[],e,s,gg)
_(cGC,aJC)
var tKC=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,7,e,s,gg)){eLC.wxVkey=1
}
eLC.wxXCkey=1
_(cGC,tKC)
var bMC=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',8,'class',1,'style',2],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,11,e,s,gg)){oNC.wxVkey=1
var oPC=_n('view')
_rz(z,oPC,'class',12,e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,13,e,s,gg)){fQC.wxVkey=1
var hSC=_v()
_(fQC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_v()
_(lWC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
if(_oz(z,20,o2C,b1C,gg)){f5C.wxVkey=1
var c6C=_v()
_(f5C,c6C)
if(_oz(z,21,o2C,b1C,gg)){c6C.wxVkey=1
var o8C=_mz(z,'view',['bindtap',22,'class',1,'data-keyword',2],[],o2C,b1C,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,25,o2C,b1C,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(c6C,o8C)
}
var h7C=_v()
_(f5C,h7C)
if(_oz(z,26,o2C,b1C,gg)){h7C.wxVkey=1
}
c6C.wxXCkey=1
h7C.wxXCkey=1
}
f5C.wxXCkey=1
return x3C
}
tYC.wxXCkey=2
_2z(z,18,eZC,oVC,cUC,gg,tYC,'item','itemIndex','*this')
return lWC
}
hSC.wxXCkey=2
_2z(z,15,oTC,e,s,gg,hSC,'historyItem','index','index')
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,27,e,s,gg)){cRC.wxVkey=1
var o0C=_mz(z,'view',['bindtap',28,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-view_bid',4],[],e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,33,e,s,gg)){lAD.wxVkey=1
var aBD=_v()
_(lAD,aBD)
if(_oz(z,34,e,s,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
}
lAD.wxXCkey=1
_(cRC,o0C)
}
else{cRC.wxVkey=2
var tCD=_v()
_(cRC,tCD)
if(_oz(z,35,e,s,gg)){tCD.wxVkey=1
var bED=_mz(z,'image',['bindtap',36,'class',1,'src',2],[],e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,39,e,s,gg)){oFD.wxVkey=1
}
oFD.wxXCkey=1
_(tCD,bED)
}
var xGD=_mz(z,'scroll-view',['data-no_repeat_view',-1,'enhanced',-1,'scrollX',-1,'bindscroll',40,'class',1,'data-view_bid',2,'data-view_key',3,'showScrollbar',4],[],e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,45,e,s,gg)){oHD.wxVkey=1
var hKD=_v()
_(oHD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',48,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],oND,cMD,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,56,oND,cMD,gg)){eRD.wxVkey=1
}
eRD.wxXCkey=1
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=2
_2z(z,46,oLD,e,s,gg,hKD,'item','index','index')
}
var fID=_v()
_(xGD,fID)
if(_oz(z,57,e,s,gg)){fID.wxVkey=1
var bSD=_v()
_(fID,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',60,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],oVD,xUD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,68,oVD,xUD,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=2
_2z(z,58,oTD,e,s,gg,bSD,'item','index','index')
}
var cJD=_v()
_(xGD,cJD)
if(_oz(z,69,e,s,gg)){cJD.wxVkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
cJD.wxXCkey=1
_(cRC,xGD)
var eDD=_v()
_(cRC,eDD)
if(_oz(z,70,e,s,gg)){eDD.wxVkey=1
}
tCD.wxXCkey=1
eDD.wxXCkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
}
else if(_oz(z,71,e,s,gg)){oNC.wxVkey=2
}
else if(_oz(z,72,e,s,gg)){oNC.wxVkey=3
}
else if(_oz(z,73,e,s,gg)){oNC.wxVkey=4
}
else if(_oz(z,74,e,s,gg)){oNC.wxVkey=5
}
var c1D=_v()
_(bMC,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_v()
_(t5D,b7D)
if(_oz(z,79,a4D,l3D,gg)){b7D.wxVkey=1
var oDE=_mz(z,'view',['class',80,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,83,a4D,l3D,gg)){cEE.wxVkey=1
}
var lGE=_v()
_(oDE,lGE)
var aHE=function(eJE,tIE,bKE,gg){
var xME=_mz(z,'view',['capture-bind:tap',86,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],eJE,tIE,gg)
var oNE=_v()
_(xME,oNE)
var fOE=_oz(z,93,eJE,tIE,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,92,eJE,tIE,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],1,12365)
_(bKE,xME)
return bKE
}
lGE.wxXCkey=2
_2z(z,84,aHE,a4D,l3D,gg,lGE,'item','index','index')
var oFE=_v()
_(oDE,oFE)
if(_oz(z,94,a4D,l3D,gg)){oFE.wxVkey=1
}
cEE.wxXCkey=1
oFE.wxXCkey=1
_(b7D,oDE)
}
var o8D=_v()
_(t5D,o8D)
if(_oz(z,95,a4D,l3D,gg)){o8D.wxVkey=1
var oRE=_mz(z,'view',['class',96,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var cSE=_v()
_(oRE,cSE)
if(_oz(z,99,a4D,l3D,gg)){cSE.wxVkey=1
}
var lUE=_v()
_(oRE,lUE)
var aVE=function(eXE,tWE,bYE,gg){
var x1E=_mz(z,'view',['capture-bind:tap',102,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],eXE,tWE,gg)
var o2E=_v()
_(x1E,o2E)
var f3E=_oz(z,109,eXE,tWE,gg)
var c4E=_gd(x[0],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,108,eXE,tWE,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[0],1,13371)
_(bYE,x1E)
return bYE
}
lUE.wxXCkey=2
_2z(z,100,aVE,a4D,l3D,gg,lUE,'item','index','index')
var oTE=_v()
_(oRE,oTE)
if(_oz(z,110,a4D,l3D,gg)){oTE.wxVkey=1
}
cSE.wxXCkey=1
oTE.wxXCkey=1
_(o8D,oRE)
}
var x9D=_v()
_(t5D,x9D)
if(_oz(z,111,a4D,l3D,gg)){x9D.wxVkey=1
var o6E=_mz(z,'view',['class',112,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var c7E=_v()
_(o6E,c7E)
if(_oz(z,115,a4D,l3D,gg)){c7E.wxVkey=1
}
var l9E=_v()
_(o6E,l9E)
var a0E=function(eBF,tAF,bCF,gg){
var xEF=_mz(z,'view',['bindtap',118,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5,'data-view_bid',6,'data-view_lab',7],[],eBF,tAF,gg)
var oFF=_v()
_(xEF,oFF)
var fGF=_oz(z,127,eBF,tAF,gg)
var cHF=_gd(x[0],fGF,e_,d_)
if(cHF){
var hIF=_1z(z,126,eBF,tAF,gg) || {}
var cur_globalf=gg.f
oFF.wxXCkey=3
cHF(hIF,hIF,oFF,gg)
gg.f=cur_globalf
}
else _w(fGF,x[0],1,14576)
_(bCF,xEF)
return bCF
}
l9E.wxXCkey=2
_2z(z,116,a0E,a4D,l3D,gg,l9E,'item','index','index')
var o8E=_v()
_(o6E,o8E)
if(_oz(z,128,a4D,l3D,gg)){o8E.wxVkey=1
}
c7E.wxXCkey=1
o8E.wxXCkey=1
_(x9D,o6E)
}
var o0D=_v()
_(t5D,o0D)
if(_oz(z,129,a4D,l3D,gg)){o0D.wxVkey=1
var oJF=_mz(z,'view',['class',130,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,133,a4D,l3D,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(oJF,oLF)
if(_oz(z,134,a4D,l3D,gg)){oLF.wxVkey=1
var tOF=_v()
_(oLF,tOF)
var ePF=_oz(z,136,a4D,l3D,gg)
var bQF=_gd(x[0],ePF,e_,d_)
if(bQF){
var oRF=_1z(z,135,a4D,l3D,gg) || {}
var cur_globalf=gg.f
tOF.wxXCkey=3
bQF(oRF,oRF,tOF,gg)
gg.f=cur_globalf
}
else _w(ePF,x[0],1,15530)
}
var lMF=_v()
_(oJF,lMF)
if(_oz(z,137,a4D,l3D,gg)){lMF.wxVkey=1
var xSF=_v()
_(lMF,xSF)
var oTF=_oz(z,139,a4D,l3D,gg)
var fUF=_gd(x[0],oTF,e_,d_)
if(fUF){
var cVF=_1z(z,138,a4D,l3D,gg) || {}
var cur_globalf=gg.f
xSF.wxXCkey=3
fUF(cVF,cVF,xSF,gg)
gg.f=cur_globalf
}
else _w(oTF,x[0],1,15748)
}
var hWF=_v()
_(oJF,hWF)
var oXF=function(oZF,cYF,l1F,gg){
var t3F=_v()
_(l1F,t3F)
if(_oz(z,142,oZF,cYF,gg)){t3F.wxVkey=1
var e4F=_mz(z,'view',['capture-bind:tap',143,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],oZF,cYF,gg)
var b5F=_v()
_(e4F,b5F)
var o6F=_oz(z,150,oZF,cYF,gg)
var x7F=_gd(x[0],o6F,e_,d_)
if(x7F){
var o8F=_1z(z,149,oZF,cYF,gg) || {}
var cur_globalf=gg.f
b5F.wxXCkey=3
x7F(o8F,o8F,b5F,gg)
gg.f=cur_globalf
}
else _w(o6F,x[0],1,16131)
_(t3F,e4F)
}
t3F.wxXCkey=1
return l1F
}
hWF.wxXCkey=2
_2z(z,140,oXF,a4D,l3D,gg,hWF,'item','index','index')
var aNF=_v()
_(oJF,aNF)
if(_oz(z,151,a4D,l3D,gg)){aNF.wxVkey=1
}
var f9F=_v()
_(oJF,f9F)
var c0F=function(oBG,hAG,cCG,gg){
var lEG=_v()
_(cCG,lEG)
if(_oz(z,154,oBG,hAG,gg)){lEG.wxVkey=1
var aFG=_mz(z,'view',['capture-bind:tap',155,'class',1,'data-index',2,'data-is-celebrity',3,'data-item',4,'data-parent-index',5,'data-stype',6],[],oBG,hAG,gg)
var tGG=_v()
_(aFG,tGG)
var eHG=_oz(z,163,oBG,hAG,gg)
var bIG=_gd(x[0],eHG,e_,d_)
if(bIG){
var oJG=_1z(z,162,oBG,hAG,gg) || {}
var cur_globalf=gg.f
tGG.wxXCkey=3
bIG(oJG,oJG,tGG,gg)
gg.f=cur_globalf
}
else _w(eHG,x[0],1,17035)
_(lEG,aFG)
}
lEG.wxXCkey=1
return cCG
}
f9F.wxXCkey=2
_2z(z,152,c0F,a4D,l3D,gg,f9F,'item','index','index')
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
_(o0D,oJF)
}
var fAE=_v()
_(t5D,fAE)
if(_oz(z,164,a4D,l3D,gg)){fAE.wxVkey=1
var xKG=_mz(z,'view',['class',165,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,168,a4D,l3D,gg)){oLG.wxVkey=1
}
var cNG=_v()
_(xKG,cNG)
var hOG=function(cQG,oPG,oRG,gg){
var aTG=_mz(z,'view',['bindtap',171,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],cQG,oPG,gg)
var tUG=_v()
_(aTG,tUG)
var eVG=_oz(z,178,cQG,oPG,gg)
var bWG=_gd(x[0],eVG,e_,d_)
if(bWG){
var oXG=_1z(z,177,cQG,oPG,gg) || {}
var cur_globalf=gg.f
tUG.wxXCkey=3
bWG(oXG,oXG,tUG,gg)
gg.f=cur_globalf
}
else _w(eVG,x[0],1,17680)
_(oRG,aTG)
return oRG
}
cNG.wxXCkey=2
_2z(z,169,hOG,a4D,l3D,gg,cNG,'item','index','index')
var fMG=_v()
_(xKG,fMG)
if(_oz(z,179,a4D,l3D,gg)){fMG.wxVkey=1
}
oLG.wxXCkey=1
fMG.wxXCkey=1
_(fAE,xKG)
}
var cBE=_v()
_(t5D,cBE)
if(_oz(z,180,a4D,l3D,gg)){cBE.wxVkey=1
var xYG=_mz(z,'view',['class',181,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,184,a4D,l3D,gg)){oZG.wxVkey=1
}
var c2G=_v()
_(xYG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_mz(z,'view',['capture-bind:tap',187,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],c5G,o4G,gg)
var t9G=_v()
_(a8G,t9G)
var e0G=_oz(z,194,c5G,o4G,gg)
var bAH=_gd(x[0],e0G,e_,d_)
if(bAH){
var oBH=_1z(z,193,c5G,o4G,gg) || {}
var cur_globalf=gg.f
t9G.wxXCkey=3
bAH(oBH,oBH,t9G,gg)
gg.f=cur_globalf
}
else _w(e0G,x[0],1,18746)
_(o6G,a8G)
return o6G
}
c2G.wxXCkey=2
_2z(z,185,h3G,a4D,l3D,gg,c2G,'item','index','index')
var f1G=_v()
_(xYG,f1G)
if(_oz(z,195,a4D,l3D,gg)){f1G.wxVkey=1
}
oZG.wxXCkey=1
f1G.wxXCkey=1
_(cBE,xYG)
}
var hCE=_v()
_(t5D,hCE)
if(_oz(z,196,a4D,l3D,gg)){hCE.wxVkey=1
var xCH=_mz(z,'view',['class',197,'data-view_bid',1,'data-view_lab',2],[],a4D,l3D,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,200,a4D,l3D,gg)){oDH.wxVkey=1
}
var cFH=_v()
_(xCH,cFH)
var hGH=function(cIH,oHH,oJH,gg){
var aLH=_mz(z,'view',['capture-bind:tap',203,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],cIH,oHH,gg)
var tMH=_v()
_(aLH,tMH)
var eNH=_oz(z,210,cIH,oHH,gg)
var bOH=_gd(x[0],eNH,e_,d_)
if(bOH){
var oPH=_1z(z,209,cIH,oHH,gg) || {}
var cur_globalf=gg.f
tMH.wxXCkey=3
bOH(oPH,oPH,tMH,gg)
gg.f=cur_globalf
}
else _w(eNH,x[0],1,19817)
_(oJH,aLH)
return oJH
}
cFH.wxXCkey=2
_2z(z,201,hGH,a4D,l3D,gg,cFH,'item','index','index')
var fEH=_v()
_(xCH,fEH)
if(_oz(z,211,a4D,l3D,gg)){fEH.wxVkey=1
}
oDH.wxXCkey=1
fEH.wxXCkey=1
_(hCE,xCH)
}
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
hCE.wxXCkey=1
return t5D
}
c1D.wxXCkey=2
_2z(z,77,o2D,e,s,gg,c1D,'result','resultIndex','resultIndex')
var xOC=_v()
_(bMC,xOC)
if(_oz(z,212,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(cGC,bMC)
}
else{cGC.wxVkey=2
var xQH=_n('view')
_rz(z,xQH,'style',213,e,s,gg)
var oRH=_mz(z,'customnavigation',['abTest',214,'id',1,'navigationText',2,'showBackImage',3],[],e,s,gg)
_(xQH,oRH)
var fSH=_n('view')
_rz(z,fSH,'class',218,e,s,gg)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,219,e,s,gg)){cTH.wxVkey=1
var oVH=_mz(z,'view',['class',220,'style',1],[],e,s,gg)
var cWH=_v()
_(oVH,cWH)
if(_oz(z,222,e,s,gg)){cWH.wxVkey=1
var lYH=_v()
_(cWH,lYH)
var aZH=function(e2H,t1H,b3H,gg){
var x5H=_v()
_(b3H,x5H)
var o6H=function(c8H,f7H,h9H,gg){
var cAI=_v()
_(h9H,cAI)
if(_oz(z,229,c8H,f7H,gg)){cAI.wxVkey=1
var oBI=_v()
_(cAI,oBI)
if(_oz(z,230,c8H,f7H,gg)){oBI.wxVkey=1
var aDI=_mz(z,'view',['bindtap',231,'class',1,'data-keyword',2],[],c8H,f7H,gg)
var tEI=_v()
_(aDI,tEI)
if(_oz(z,234,c8H,f7H,gg)){tEI.wxVkey=1
}
tEI.wxXCkey=1
_(oBI,aDI)
}
var lCI=_v()
_(cAI,lCI)
if(_oz(z,235,c8H,f7H,gg)){lCI.wxVkey=1
}
oBI.wxXCkey=1
lCI.wxXCkey=1
}
cAI.wxXCkey=1
return h9H
}
x5H.wxXCkey=2
_2z(z,227,o6H,e2H,t1H,gg,x5H,'item','itemIndex','*this')
return b3H
}
lYH.wxXCkey=2
_2z(z,224,aZH,e,s,gg,lYH,'historyItem','index','index')
}
var oXH=_v()
_(oVH,oXH)
if(_oz(z,236,e,s,gg)){oXH.wxVkey=1
var eFI=_mz(z,'view',['bindtap',237,'class',1,'data-tag_lab',2,'data-val_bid',3,'data-view_bid',4],[],e,s,gg)
var bGI=_v()
_(eFI,bGI)
if(_oz(z,242,e,s,gg)){bGI.wxVkey=1
var oHI=_v()
_(bGI,oHI)
if(_oz(z,243,e,s,gg)){oHI.wxVkey=1
}
oHI.wxXCkey=1
}
bGI.wxXCkey=1
_(oXH,eFI)
}
else{oXH.wxVkey=2
var xII=_v()
_(oXH,xII)
if(_oz(z,244,e,s,gg)){xII.wxVkey=1
var fKI=_mz(z,'image',['bindtap',245,'class',1,'src',2],[],e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,248,e,s,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
_(xII,fKI)
}
var hMI=_mz(z,'scroll-view',['data-no_repeat_view',-1,'enhanced',-1,'scrollX',-1,'bindscroll',249,'class',1,'data-view_bid',2,'data-view_key',3,'showScrollbar',4],[],e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,254,e,s,gg)){oNI.wxVkey=1
var lQI=_v()
_(oNI,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',257,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],eTI,tSI,gg)
var oXI=_v()
_(xWI,oXI)
if(_oz(z,265,eTI,tSI,gg)){oXI.wxVkey=1
}
oXI.wxXCkey=1
_(bUI,xWI)
return bUI
}
lQI.wxXCkey=2
_2z(z,255,aRI,e,s,gg,lQI,'item','index','index')
}
var cOI=_v()
_(hMI,cOI)
if(_oz(z,266,e,s,gg)){cOI.wxVkey=1
var fYI=_v()
_(cOI,fYI)
var cZI=function(o2I,h1I,c3I,gg){
var l5I=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',269,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_key',7],[],o2I,h1I,gg)
var a6I=_v()
_(l5I,a6I)
if(_oz(z,277,o2I,h1I,gg)){a6I.wxVkey=1
}
a6I.wxXCkey=1
_(c3I,l5I)
return c3I
}
fYI.wxXCkey=2
_2z(z,267,cZI,e,s,gg,fYI,'item','index','index')
}
var oPI=_v()
_(hMI,oPI)
if(_oz(z,278,e,s,gg)){oPI.wxVkey=1
}
oNI.wxXCkey=1
cOI.wxXCkey=1
oPI.wxXCkey=1
_(oXH,hMI)
var oJI=_v()
_(oXH,oJI)
if(_oz(z,279,e,s,gg)){oJI.wxVkey=1
}
xII.wxXCkey=1
oJI.wxXCkey=1
}
cWH.wxXCkey=1
oXH.wxXCkey=1
_(cTH,oVH)
}
else if(_oz(z,280,e,s,gg)){cTH.wxVkey=2
}
else if(_oz(z,281,e,s,gg)){cTH.wxVkey=3
}
else if(_oz(z,282,e,s,gg)){cTH.wxVkey=4
}
else if(_oz(z,283,e,s,gg)){cTH.wxVkey=5
}
var hUH=_v()
_(fSH,hUH)
if(_oz(z,284,e,s,gg)){hUH.wxVkey=1
var t7I=_mz(z,'scroll-view',['scrollWithAnimation',-1,'bindscroll',285,'class',1,'scrollLeft',2,'scrollX',3,'throttle',4],[],e,s,gg)
var e8I=_v()
_(t7I,e8I)
var b9I=function(xAJ,o0I,oBJ,gg){
var cDJ=_mz(z,'view',['data-no_repeat_view',-1,'bindtap',293,'class',1,'data-index',2,'data-name',3,'data-tabType',4,'data-val_bid',5,'data-val_lab',6,'data-view_bid',7,'data-view_key',8,'id',9],[],xAJ,o0I,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,303,xAJ,o0I,gg)){hEJ.wxVkey=1
}
hEJ.wxXCkey=1
_(oBJ,cDJ)
return oBJ
}
e8I.wxXCkey=2
_2z(z,291,b9I,e,s,gg,e8I,'item','index','index')
_(hUH,t7I)
}
cTH.wxXCkey=1
hUH.wxXCkey=1
_(xQH,fSH)
var oFJ=_v()
_(xQH,oFJ)
var cGJ=function(lIJ,oHJ,aJJ,gg){
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,308,lIJ,oHJ,gg)){eLJ.wxVkey=1
var bMJ=_mz(z,'scroll-view',['enablePassive',-1,'scrollY',-1,'bindscroll',309,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'style',4],[],lIJ,oHJ,gg)
var oNJ=_v()
_(bMJ,oNJ)
if(_oz(z,314,lIJ,oHJ,gg)){oNJ.wxVkey=1
var oPJ=_v()
_(oNJ,oPJ)
var fQJ=function(hSJ,cRJ,oTJ,gg){
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,319,hSJ,cRJ,gg)){oVJ.wxVkey=1
var f5J=_mz(z,'view',['data-no_repeat_view',-1,'class',320,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var h7J=_v()
_(f5J,h7J)
var o8J=function(o0J,c9J,lAK,gg){
var tCK=_mz(z,'view',['capture-bind:tap',326,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],o0J,c9J,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,332,o0J,c9J,gg)){eDK.wxVkey=1
var bEK=_v()
_(eDK,bEK)
var oFK=_oz(z,334,o0J,c9J,gg)
var xGK=_gd(x[0],oFK,e_,d_)
if(xGK){
var oHK=_1z(z,333,o0J,c9J,gg) || {}
var cur_globalf=gg.f
bEK.wxXCkey=3
xGK(oHK,oHK,bEK,gg)
gg.f=cur_globalf
}
else _w(oFK,x[0],1,34778)
}
else{eDK.wxVkey=2
var fIK=_v()
_(eDK,fIK)
var cJK=_oz(z,336,o0J,c9J,gg)
var hKK=_gd(x[0],cJK,e_,d_)
if(hKK){
var oLK=_1z(z,335,o0J,c9J,gg) || {}
var cur_globalf=gg.f
fIK.wxXCkey=3
hKK(oLK,oLK,fIK,gg)
gg.f=cur_globalf
}
else _w(cJK,x[0],1,34891)
}
eDK.wxXCkey=1
_(lAK,tCK)
return lAK
}
h7J.wxXCkey=2
_2z(z,324,o8J,hSJ,cRJ,gg,h7J,'item','index','index')
var c6J=_v()
_(f5J,c6J)
if(_oz(z,337,hSJ,cRJ,gg)){c6J.wxVkey=1
}
c6J.wxXCkey=1
_(oVJ,f5J)
}
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,338,hSJ,cRJ,gg)){lWJ.wxVkey=1
var cMK=_mz(z,'view',['data-no_repeat_view',-1,'class',339,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var lOK=_v()
_(cMK,lOK)
var aPK=function(eRK,tQK,bSK,gg){
var xUK=_mz(z,'view',['capture-bind:tap',345,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],eRK,tQK,gg)
var oVK=_v()
_(xUK,oVK)
var fWK=_oz(z,352,eRK,tQK,gg)
var cXK=_gd(x[0],fWK,e_,d_)
if(cXK){
var hYK=_1z(z,351,eRK,tQK,gg) || {}
var cur_globalf=gg.f
oVK.wxXCkey=3
cXK(hYK,hYK,oVK,gg)
gg.f=cur_globalf
}
else _w(fWK,x[0],1,35991)
_(bSK,xUK)
return bSK
}
lOK.wxXCkey=2
_2z(z,343,aPK,hSJ,cRJ,gg,lOK,'item','index','index')
var oNK=_v()
_(cMK,oNK)
if(_oz(z,353,hSJ,cRJ,gg)){oNK.wxVkey=1
}
oNK.wxXCkey=1
_(lWJ,cMK)
}
var aXJ=_v()
_(oTJ,aXJ)
if(_oz(z,354,hSJ,cRJ,gg)){aXJ.wxVkey=1
var oZK=_mz(z,'view',['data-no_repeat_view',-1,'class',355,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var o2K=_v()
_(oZK,o2K)
var l3K=function(t5K,a4K,e6K,gg){
var o8K=_mz(z,'view',['bindtap',361,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5,'data-view_bid',6,'data-view_lab',7],[],t5K,a4K,gg)
var x9K=_v()
_(o8K,x9K)
var o0K=_oz(z,370,t5K,a4K,gg)
var fAL=_gd(x[0],o0K,e_,d_)
if(fAL){
var cBL=_1z(z,369,t5K,a4K,gg) || {}
var cur_globalf=gg.f
x9K.wxXCkey=3
fAL(cBL,cBL,x9K,gg)
gg.f=cur_globalf
}
else _w(o0K,x[0],1,37275)
_(e6K,o8K)
return e6K
}
o2K.wxXCkey=2
_2z(z,359,l3K,hSJ,cRJ,gg,o2K,'item','index','index')
var c1K=_v()
_(oZK,c1K)
if(_oz(z,371,hSJ,cRJ,gg)){c1K.wxVkey=1
}
c1K.wxXCkey=1
_(aXJ,oZK)
}
var tYJ=_v()
_(oTJ,tYJ)
if(_oz(z,372,hSJ,cRJ,gg)){tYJ.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',373,hSJ,cRJ,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,374,hSJ,cRJ,gg)){oDL.wxVkey=1
var oFL=_v()
_(oDL,oFL)
var lGL=_oz(z,376,hSJ,cRJ,gg)
var aHL=_gd(x[0],lGL,e_,d_)
if(aHL){
var tIL=_1z(z,375,hSJ,cRJ,gg) || {}
var cur_globalf=gg.f
oFL.wxXCkey=3
aHL(tIL,tIL,oFL,gg)
gg.f=cur_globalf
}
else _w(lGL,x[0],1,38076)
}
var cEL=_v()
_(hCL,cEL)
if(_oz(z,377,hSJ,cRJ,gg)){cEL.wxVkey=1
var eJL=_v()
_(cEL,eJL)
var bKL=_oz(z,379,hSJ,cRJ,gg)
var oLL=_gd(x[0],bKL,e_,d_)
if(oLL){
var xML=_1z(z,378,hSJ,cRJ,gg) || {}
var cur_globalf=gg.f
eJL.wxXCkey=3
oLL(xML,xML,eJL,gg)
gg.f=cur_globalf
}
else _w(bKL,x[0],1,38307)
}
oDL.wxXCkey=1
cEL.wxXCkey=1
_(tYJ,hCL)
}
var eZJ=_v()
_(oTJ,eZJ)
if(_oz(z,380,hSJ,cRJ,gg)){eZJ.wxVkey=1
var oNL=_mz(z,'view',['data-no_repeat_view',-1,'class',381,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var cPL=_v()
_(oNL,cPL)
var hQL=function(cSL,oRL,oTL,gg){
var aVL=_mz(z,'view',['capture-bind:tap',387,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],cSL,oRL,gg)
var tWL=_v()
_(aVL,tWL)
var eXL=_oz(z,394,cSL,oRL,gg)
var bYL=_gd(x[0],eXL,e_,d_)
if(bYL){
var oZL=_1z(z,393,cSL,oRL,gg) || {}
var cur_globalf=gg.f
tWL.wxXCkey=3
bYL(oZL,oZL,tWL,gg)
gg.f=cur_globalf
}
else _w(eXL,x[0],1,39085)
_(oTL,aVL)
return oTL
}
cPL.wxXCkey=2
_2z(z,385,hQL,hSJ,cRJ,gg,cPL,'item','index','index')
var fOL=_v()
_(oNL,fOL)
if(_oz(z,395,hSJ,cRJ,gg)){fOL.wxVkey=1
}
fOL.wxXCkey=1
_(eZJ,oNL)
}
var b1J=_v()
_(oTJ,b1J)
if(_oz(z,396,hSJ,cRJ,gg)){b1J.wxVkey=1
var x1L=_v()
_(b1J,x1L)
var o2L=function(c4L,f3L,h5L,gg){
var c7L=_mz(z,'view',['capture-bind:tap',399,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],c4L,f3L,gg)
var o8L=_v()
_(c7L,o8L)
var l9L=_oz(z,406,c4L,f3L,gg)
var a0L=_gd(x[0],l9L,e_,d_)
if(a0L){
var tAM=_1z(z,405,c4L,f3L,gg) || {}
var cur_globalf=gg.f
o8L.wxXCkey=3
a0L(tAM,tAM,o8L,gg)
gg.f=cur_globalf
}
else _w(l9L,x[0],1,40248)
_(h5L,c7L)
return h5L
}
x1L.wxXCkey=2
_2z(z,397,o2L,hSJ,cRJ,gg,x1L,'item','index','index')
}
var o2J=_v()
_(oTJ,o2J)
if(_oz(z,407,hSJ,cRJ,gg)){o2J.wxVkey=1
var eBM=_mz(z,'view',['data-no_repeat_view',-1,'class',408,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var oDM=_v()
_(eBM,oDM)
var xEM=function(fGM,oFM,cHM,gg){
var oJM=_mz(z,'view',['capture-bind:tap',414,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],fGM,oFM,gg)
var cKM=_v()
_(oJM,cKM)
var oLM=_oz(z,421,fGM,oFM,gg)
var lMM=_gd(x[0],oLM,e_,d_)
if(lMM){
var aNM=_1z(z,420,fGM,oFM,gg) || {}
var cur_globalf=gg.f
cKM.wxXCkey=3
lMM(aNM,aNM,cKM,gg)
gg.f=cur_globalf
}
else _w(oLM,x[0],1,40987)
_(cHM,oJM)
return cHM
}
oDM.wxXCkey=2
_2z(z,412,xEM,hSJ,cRJ,gg,oDM,'item','index','index')
var bCM=_v()
_(eBM,bCM)
if(_oz(z,422,hSJ,cRJ,gg)){bCM.wxVkey=1
}
bCM.wxXCkey=1
_(o2J,eBM)
}
var x3J=_v()
_(oTJ,x3J)
if(_oz(z,423,hSJ,cRJ,gg)){x3J.wxVkey=1
var tOM=_mz(z,'view',['data-no_repeat_view',-1,'class',424,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var bQM=_v()
_(tOM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_mz(z,'view',['bindtap',430,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],oTM,xSM,gg)
var oXM=_v()
_(hWM,oXM)
var cYM=_oz(z,437,oTM,xSM,gg)
var oZM=_gd(x[0],cYM,e_,d_)
if(oZM){
var l1M=_1z(z,436,oTM,xSM,gg) || {}
var cur_globalf=gg.f
oXM.wxXCkey=3
oZM(l1M,l1M,oXM,gg)
gg.f=cur_globalf
}
else _w(cYM,x[0],1,42068)
_(fUM,hWM)
return fUM
}
bQM.wxXCkey=2
_2z(z,428,oRM,hSJ,cRJ,gg,bQM,'item','index','index')
var ePM=_v()
_(tOM,ePM)
if(_oz(z,438,hSJ,cRJ,gg)){ePM.wxVkey=1
}
ePM.wxXCkey=1
_(x3J,tOM)
}
var o4J=_v()
_(oTJ,o4J)
if(_oz(z,439,hSJ,cRJ,gg)){o4J.wxVkey=1
var a2M=_mz(z,'view',['data-no_repeat_view',-1,'class',440,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],hSJ,cRJ,gg)
var e4M=_v()
_(a2M,e4M)
var b5M=function(x7M,o6M,o8M,gg){
var c0M=_mz(z,'view',['capture-bind:tap',446,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],x7M,o6M,gg)
var hAN=_v()
_(c0M,hAN)
var oBN=_oz(z,453,x7M,o6M,gg)
var cCN=_gd(x[0],oBN,e_,d_)
if(cCN){
var oDN=_1z(z,452,x7M,o6M,gg) || {}
var cur_globalf=gg.f
hAN.wxXCkey=3
cCN(oDN,oDN,hAN,gg)
gg.f=cur_globalf
}
else _w(oBN,x[0],1,43293)
_(o8M,c0M)
return o8M
}
e4M.wxXCkey=2
_2z(z,444,b5M,hSJ,cRJ,gg,e4M,'item','index','index')
var t3M=_v()
_(a2M,t3M)
if(_oz(z,454,hSJ,cRJ,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
_(o4J,a2M)
}
oVJ.wxXCkey=1
lWJ.wxXCkey=1
aXJ.wxXCkey=1
tYJ.wxXCkey=1
eZJ.wxXCkey=1
b1J.wxXCkey=1
o2J.wxXCkey=1
x3J.wxXCkey=1
o4J.wxXCkey=1
return oTJ
}
oPJ.wxXCkey=2
_2z(z,317,fQJ,lIJ,oHJ,gg,oPJ,'result','resultIndex','resultIndex')
}
else if(_oz(z,455,lIJ,oHJ,gg)){oNJ.wxVkey=2
var lEN=_v()
_(oNJ,lEN)
var aFN=function(eHN,tGN,bIN,gg){
var xKN=_v()
_(bIN,xKN)
if(_oz(z,460,eHN,tGN,gg)){xKN.wxVkey=1
var oLN=_v()
_(xKN,oLN)
var fMN=function(hON,cNN,oPN,gg){
var oRN=_mz(z,'view',['capture-bind:tap',463,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],hON,cNN,gg)
var lSN=_v()
_(oRN,lSN)
if(_oz(z,469,hON,cNN,gg)){lSN.wxVkey=1
var aTN=_v()
_(lSN,aTN)
var tUN=_oz(z,471,hON,cNN,gg)
var eVN=_gd(x[0],tUN,e_,d_)
if(eVN){
var bWN=_1z(z,470,hON,cNN,gg) || {}
var cur_globalf=gg.f
aTN.wxXCkey=3
eVN(bWN,bWN,aTN,gg)
gg.f=cur_globalf
}
else _w(tUN,x[0],1,44511)
}
else{lSN.wxVkey=2
var oXN=_v()
_(lSN,oXN)
var xYN=_oz(z,473,hON,cNN,gg)
var oZN=_gd(x[0],xYN,e_,d_)
if(oZN){
var f1N=_1z(z,472,hON,cNN,gg) || {}
var cur_globalf=gg.f
oXN.wxXCkey=3
oZN(f1N,f1N,oXN,gg)
gg.f=cur_globalf
}
else _w(xYN,x[0],1,44624)
}
lSN.wxXCkey=1
_(oPN,oRN)
return oPN
}
oLN.wxXCkey=2
_2z(z,461,fMN,eHN,tGN,gg,oLN,'item','index','index')
}
xKN.wxXCkey=1
return bIN
}
lEN.wxXCkey=2
_2z(z,458,aFN,lIJ,oHJ,gg,lEN,'result','resultIndex','resultIndex')
}
else if(_oz(z,474,lIJ,oHJ,gg)){oNJ.wxVkey=3
var c2N=_v()
_(oNJ,c2N)
var h3N=function(c5N,o4N,o6N,gg){
var a8N=_v()
_(o6N,a8N)
if(_oz(z,479,c5N,o4N,gg)){a8N.wxVkey=1
var t9N=_v()
_(a8N,t9N)
var e0N=function(oBO,bAO,xCO,gg){
var fEO=_mz(z,'view',['bindtap',482,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5,'data-view_bid',6,'data-view_lab',7],[],oBO,bAO,gg)
var cFO=_v()
_(fEO,cFO)
var hGO=_oz(z,491,oBO,bAO,gg)
var oHO=_gd(x[0],hGO,e_,d_)
if(oHO){
var cIO=_1z(z,490,oBO,bAO,gg) || {}
var cur_globalf=gg.f
cFO.wxXCkey=3
oHO(cIO,cIO,cFO,gg)
gg.f=cur_globalf
}
else _w(hGO,x[0],1,45646)
_(xCO,fEO)
return xCO
}
t9N.wxXCkey=2
_2z(z,480,e0N,c5N,o4N,gg,t9N,'item','index','index')
}
a8N.wxXCkey=1
return o6N
}
c2N.wxXCkey=2
_2z(z,477,h3N,lIJ,oHJ,gg,c2N,'result','resultIndex','resultIndex')
}
else if(_oz(z,492,lIJ,oHJ,gg)){oNJ.wxVkey=4
var oJO=_v()
_(oNJ,oJO)
var lKO=function(tMO,aLO,eNO,gg){
var oPO=_v()
_(eNO,oPO)
if(_oz(z,497,tMO,aLO,gg)){oPO.wxVkey=1
var cTO=_n('view')
_rz(z,cTO,'class',498,tMO,aLO,gg)
var hUO=_v()
_(cTO,hUO)
if(_oz(z,499,tMO,aLO,gg)){hUO.wxVkey=1
var cWO=_v()
_(hUO,cWO)
var oXO=_oz(z,501,tMO,aLO,gg)
var lYO=_gd(x[0],oXO,e_,d_)
if(lYO){
var aZO=_1z(z,500,tMO,aLO,gg) || {}
var cur_globalf=gg.f
cWO.wxXCkey=3
lYO(aZO,aZO,cWO,gg)
gg.f=cur_globalf
}
else _w(oXO,x[0],1,46215)
}
var oVO=_v()
_(cTO,oVO)
if(_oz(z,502,tMO,aLO,gg)){oVO.wxVkey=1
var t1O=_v()
_(oVO,t1O)
var e2O=_oz(z,504,tMO,aLO,gg)
var b3O=_gd(x[0],e2O,e_,d_)
if(b3O){
var o4O=_1z(z,503,tMO,aLO,gg) || {}
var cur_globalf=gg.f
t1O.wxXCkey=3
b3O(o4O,o4O,t1O,gg)
gg.f=cur_globalf
}
else _w(e2O,x[0],1,46446)
}
hUO.wxXCkey=1
oVO.wxXCkey=1
_(oPO,cTO)
}
var xQO=_v()
_(eNO,xQO)
if(_oz(z,505,tMO,aLO,gg)){xQO.wxVkey=1
var x5O=_v()
_(xQO,x5O)
var o6O=function(c8O,f7O,h9O,gg){
var cAP=_mz(z,'view',['capture-bind:tap',508,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],c8O,f7O,gg)
var oBP=_v()
_(cAP,oBP)
var lCP=_oz(z,515,c8O,f7O,gg)
var aDP=_gd(x[0],lCP,e_,d_)
if(aDP){
var tEP=_1z(z,514,c8O,f7O,gg) || {}
var cur_globalf=gg.f
oBP.wxXCkey=3
aDP(tEP,tEP,oBP,gg)
gg.f=cur_globalf
}
else _w(lCP,x[0],1,47321)
_(h9O,cAP)
return h9O
}
x5O.wxXCkey=2
_2z(z,506,o6O,tMO,aLO,gg,x5O,'item','index','index')
}
var oRO=_v()
_(eNO,oRO)
if(_oz(z,516,tMO,aLO,gg)){oRO.wxVkey=1
var eFP=_mz(z,'view',['data-no_repeat_view',-1,'class',517,'data-view_bid',1,'data-view_key',2,'data-view_lab',3],[],tMO,aLO,gg)
var oHP=_v()
_(eFP,oHP)
var xIP=function(fKP,oJP,cLP,gg){
var oNP=_mz(z,'view',['capture-bind:tap',523,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],fKP,oJP,gg)
var cOP=_v()
_(oNP,cOP)
var oPP=_oz(z,530,fKP,oJP,gg)
var lQP=_gd(x[0],oPP,e_,d_)
if(lQP){
var aRP=_1z(z,529,fKP,oJP,gg) || {}
var cur_globalf=gg.f
cOP.wxXCkey=3
lQP(aRP,aRP,cOP,gg)
gg.f=cur_globalf
}
else _w(oPP,x[0],1,48060)
_(cLP,oNP)
return cLP
}
oHP.wxXCkey=2
_2z(z,521,xIP,tMO,aLO,gg,oHP,'item','index','index')
var bGP=_v()
_(eFP,bGP)
if(_oz(z,531,tMO,aLO,gg)){bGP.wxVkey=1
}
bGP.wxXCkey=1
_(oRO,eFP)
}
var fSO=_v()
_(eNO,fSO)
if(_oz(z,532,tMO,aLO,gg)){fSO.wxVkey=1
var tSP=_v()
_(fSO,tSP)
var eTP=function(oVP,bUP,xWP,gg){
var fYP=_mz(z,'view',['capture-bind:tap',535,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],oVP,bUP,gg)
var cZP=_v()
_(fYP,cZP)
var h1P=_oz(z,542,oVP,bUP,gg)
var o2P=_gd(x[0],h1P,e_,d_)
if(o2P){
var c3P=_1z(z,541,oVP,bUP,gg) || {}
var cur_globalf=gg.f
cZP.wxXCkey=3
o2P(c3P,c3P,cZP,gg)
gg.f=cur_globalf
}
else _w(h1P,x[0],1,49057)
_(xWP,fYP)
return xWP
}
tSP.wxXCkey=2
_2z(z,533,eTP,tMO,aLO,gg,tSP,'item','index','index')
}
oPO.wxXCkey=1
xQO.wxXCkey=1
oRO.wxXCkey=1
fSO.wxXCkey=1
return eNO
}
oJO.wxXCkey=2
_2z(z,495,lKO,lIJ,oHJ,gg,oJO,'result','resultIndex','resultIndex')
}
else if(_oz(z,543,lIJ,oHJ,gg)){oNJ.wxVkey=5
var o4P=_n('view')
var a6P=_v()
_(o4P,a6P)
var t7P=function(b9P,e8P,o0P,gg){
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,548,b9P,e8P,gg)){oBQ.wxVkey=1
var fCQ=_v()
_(oBQ,fCQ)
var cDQ=function(oFQ,hEQ,cGQ,gg){
var lIQ=_mz(z,'view',['bindtap',551,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],oFQ,hEQ,gg)
var aJQ=_v()
_(lIQ,aJQ)
var tKQ=_oz(z,558,oFQ,hEQ,gg)
var eLQ=_gd(x[0],tKQ,e_,d_)
if(eLQ){
var bMQ=_1z(z,557,oFQ,hEQ,gg) || {}
var cur_globalf=gg.f
aJQ.wxXCkey=3
eLQ(bMQ,bMQ,aJQ,gg)
gg.f=cur_globalf
}
else _w(tKQ,x[0],1,49876)
_(cGQ,lIQ)
return cGQ
}
fCQ.wxXCkey=2
_2z(z,549,cDQ,b9P,e8P,gg,fCQ,'item','index','index')
}
oBQ.wxXCkey=1
return o0P
}
a6P.wxXCkey=2
_2z(z,546,t7P,lIJ,oHJ,gg,a6P,'result','resultIndex','resultIndex')
var l5P=_v()
_(o4P,l5P)
if(_oz(z,559,lIJ,oHJ,gg)){l5P.wxVkey=1
}
l5P.wxXCkey=1
_(oNJ,o4P)
}
else if(_oz(z,560,lIJ,oHJ,gg)){oNJ.wxVkey=6
var oNQ=_v()
_(oNJ,oNQ)
var xOQ=function(fQQ,oPQ,cRQ,gg){
var oTQ=_v()
_(cRQ,oTQ)
if(_oz(z,565,fQQ,oPQ,gg)){oTQ.wxVkey=1
var cUQ=_v()
_(oTQ,cUQ)
var oVQ=function(aXQ,lWQ,tYQ,gg){
var b1Q=_mz(z,'view',['capture-bind:tap',568,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],aXQ,lWQ,gg)
var o2Q=_v()
_(b1Q,o2Q)
var x3Q=_oz(z,575,aXQ,lWQ,gg)
var o4Q=_gd(x[0],x3Q,e_,d_)
if(o4Q){
var f5Q=_1z(z,574,aXQ,lWQ,gg) || {}
var cur_globalf=gg.f
o2Q.wxXCkey=3
o4Q(f5Q,f5Q,o2Q,gg)
gg.f=cur_globalf
}
else _w(x3Q,x[0],1,50905)
_(tYQ,b1Q)
return tYQ
}
cUQ.wxXCkey=2
_2z(z,566,oVQ,fQQ,oPQ,gg,cUQ,'item','index','index')
}
oTQ.wxXCkey=1
return cRQ
}
oNQ.wxXCkey=2
_2z(z,563,xOQ,lIJ,oHJ,gg,oNQ,'result','resultIndex','resultIndex')
}
else if(_oz(z,576,lIJ,oHJ,gg)){oNJ.wxVkey=7
var c6Q=_v()
_(oNJ,c6Q)
var h7Q=function(c9Q,o8Q,o0Q,gg){
var aBR=_v()
_(o0Q,aBR)
if(_oz(z,581,c9Q,o8Q,gg)){aBR.wxVkey=1
var tCR=_v()
_(aBR,tCR)
var eDR=function(oFR,bER,xGR,gg){
var fIR=_mz(z,'view',['capture-bind:tap',584,'class',1,'data-index',2,'data-item',3,'data-parent-index',4,'data-stype',5],[],oFR,bER,gg)
var cJR=_v()
_(fIR,cJR)
var hKR=_oz(z,591,oFR,bER,gg)
var oLR=_gd(x[0],hKR,e_,d_)
if(oLR){
var cMR=_1z(z,590,oFR,bER,gg) || {}
var cur_globalf=gg.f
cJR.wxXCkey=3
oLR(cMR,cMR,cJR,gg)
gg.f=cur_globalf
}
else _w(hKR,x[0],1,51702)
_(xGR,fIR)
return xGR
}
tCR.wxXCkey=2
_2z(z,582,eDR,c9Q,o8Q,gg,tCR,'item','index','index')
}
aBR.wxXCkey=1
return o0Q
}
c6Q.wxXCkey=2
_2z(z,579,h7Q,lIJ,oHJ,gg,c6Q,'result','resultIndex','resultIndex')
}
var xOJ=_v()
_(bMJ,xOJ)
if(_oz(z,592,lIJ,oHJ,gg)){xOJ.wxVkey=1
}
oNJ.wxXCkey=1
xOJ.wxXCkey=1
_(eLJ,bMJ)
}
eLJ.wxXCkey=1
return aJJ
}
oFJ.wxXCkey=2
_2z(z,306,cGJ,e,s,gg,oFJ,'tab','tabIndex','tabIndex')
_(cGC,xQH)
}
var oNR=_mz(z,'dialog',['catchtap',593,'customClass',1,'customModalLayer',2,'id',3,'isShowCloseBtn',4],[],e,s,gg)
var lOR=_n('view')
_rz(z,lOR,'slot',598,e,s,gg)
var aPR=_mz(z,'view',['catchtap',599,'class',1],[],e,s,gg)
var tQR=_v()
_(aPR,tQR)
if(_oz(z,601,e,s,gg)){tQR.wxVkey=1
var bSR=_v()
_(tQR,bSR)
var oTR=_oz(z,603,e,s,gg)
var xUR=_gd(x[0],oTR,e_,d_)
if(xUR){
var oVR=_1z(z,602,e,s,gg) || {}
var cur_globalf=gg.f
bSR.wxXCkey=3
xUR(oVR,oVR,bSR,gg)
gg.f=cur_globalf
}
else _w(oTR,x[0],1,53156)
}
var eRR=_v()
_(aPR,eRR)
if(_oz(z,604,e,s,gg)){eRR.wxVkey=1
}
tQR.wxXCkey=1
eRR.wxXCkey=1
_(lOR,aPR)
_(oNR,lOR)
_(r,oNR)
var oHC=_v()
_(r,oHC)
if(_oz(z,605,e,s,gg)){oHC.wxVkey=1
var fWR=_v()
_(oHC,fWR)
var cXR=_oz(z,607,e,s,gg)
var hYR=_gd(x[0],cXR,e_,d_)
if(hYR){
var oZR=_1z(z,606,e,s,gg) || {}
var cur_globalf=gg.f
fWR.wxXCkey=3
hYR(oZR,oZR,fWR,gg)
gg.f=cur_globalf
}
else _w(cXR,x[0],1,53588)
}
var lIC=_v()
_(r,lIC)
if(_oz(z,608,e,s,gg)){lIC.wxVkey=1
var c1R=_mz(z,'view',['catchtap',609,'class',1],[],e,s,gg)
var o2R=_mz(z,'view',['catchtap',611,'class',1],[],e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,613,e,s,gg)){l3R.wxVkey=1
}
l3R.wxXCkey=1
_(c1R,o2R)
_(lIC,c1R)
}
_ic(x[15],e_,x[0],e,s,r,gg);
cGC.wxXCkey=1
cGC.wxXCkey=3
cGC.wxXCkey=3
oHC.wxXCkey=1
lIC.wxXCkey=1
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
hEC.pop()
oFC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4],x[5],x[6],x[7],x[8],x[9],x[10],x[11],x[12],x[13],x[14]],ic:[x[15]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/index.wxml'] = [$gwx4_XC_4, './pages/search/index.wxml'];else __wxAppCode__['pages/search/index.wxml'] = $gwx4_XC_4( './pages/search/index.wxml' );
	;__wxRoute = "pages/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/index.js";define("pages/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return t&&t.__esModule?t:{default:t}}function e(t){if(Array.isArray(t)){for(var e=0,i=Array(t.length);e<t.length;e++)i[e]=t[e];return i}return Array.from(t)}function i(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}function o(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function o(a,r){try{var n=e[a](r),s=n.value}catch(t){return void i(t)}if(!n.done)return Promise.resolve(s).then((function(t){o("next",t)}),(function(t){o("throw",t)}));t(s)}("next")}))}}var a=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var i=[],o=!0,a=!1,r=void 0;try{for(var n,s=t[Symbol.iterator]();!(o=(n=s.next()).done)&&(i.push(n.value),!e||i.length!==e);o=!0);}catch(t){a=!0,r=t}finally{try{!o&&s.return&&s.return()}finally{if(a)throw r}}return i}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},n=t(require("../../scripts/utils")),s=t(require("../../scripts/show/activity")),c=getApp(),h=require("../../scripts/analytics"),d=require("../../scripts/user-task/utils"),l=d.userClick,u=d.userTaskTypeList,f=require("../../scripts/utils").compareVersion,p=require("./_rain"),g=require("./scripts/shows"),y=g.META_MAP,m=g.COUPON_STATUS,v=g.EFFECT_TYPE,w=g.CLICK_SEARCH_ENTRY,b=g.WISH_CORD_STATUS,T=g.WISH_CORD_HOT_STATUS,S=g.TAB_LIST_DEFAULT,k=g.formatKeyword,I=g.formatTourCard,_=g.formatWishCard,x=g.formatBrands,D=g.integratedSearch,A=g.integratedSearchNew,C=g.changeTourWish,H=require("../../scripts/movie").movieWish,P=require("../../scripts/advert"),L=34/750*wx.getSystemInfoSync().windowWidth,R=.068*wx.getSystemInfoSync().windowWidth,W=void 0,M={offset:0,limit:10,total:0,hasMore:!1};c.MoviePage({scrollTop:null,val_cid:"c_miniprogram_search_homepage",data:{META_MAP:y,EFFECT_TYPE:v,WISH_CORD_STATUS:b,WISH_CORD_HOT_STATUS:T,type:-1,keyword:"",focus:!1,history:[],scrollLeft:0,delHistory:[],bakHistory:[],isDeleteHistory:!1,historyCollapsed:!0,isLine2HideLastItem:!1,results:[],hasResults:!0,showSuggestion:!0,correctionV2:"",correctionTypeV2:0,tagImgShow:!0,intent:{},placeholder:"",link:"",movieId:"",couponInfo:{},effectType:1,showRain:!1,isShowAllTour:!1,bannerAdvertData:null,hideBannerAdvert:!0,hotSearchData:{},showHotSearchRuleDialog:!1,showHotSearchRulePlaceholder:!1},preRequestArr:["abTestRequest"],searchHistoryKey:"searchHistory",quickJumpMap:{},onLoad:function(t,e){var i=this,o=t.placeholder,a=t.link,r=void 0===a?"":a,s=t.movieId,h=void 0===s?"":s,d=t.keyword,l=void 0===d?"":d,u=t.type,f=t.searchUrl,g=void 0===f?"":f,m=t.searchIdx,v=t.searchType,w=void 0===v?"":v,b=t.mytTag,T=void 0===b?"":b;if(this.options=t,t.keyword=l,t.type=u?+u:"-1","cinema"!==t.source?(this.initTabs(),this.loadTabs(e.abTestRequest)):this.getScrollViewTop(),this.getStatusBarHeight(),this.setData({keyword:l,type:t.type,placeholder:o||y[t.type].placeholder,link:r,mytTag:T?o+" "+T:"",movieId:h,searchUrl:g,searchIdx:m,searchType:w,oldToken:c.$user.token,oldMtToken:this.getMtToken(),hideBannerAdvert:!!c.get("hide_search_banner_advert")}),l.length)return this.data.abTest?this.integratedSearchWordForPaging(0)({activeTab:0,keyword:l,loadType:"onLoad"}):this.integratedSearchWord(0)(l);this.searchHistoryKey+="["+t.type+"]",this.showSuggestion(),this.loadFont(),this.focusTimer=setTimeout((function(){i.focusTimer=null,i.setData({focus:!0})}),1e3),this.rain=new p({page:this}),this.couponDialog=this.selectComponent("#searchAnimationDialog"),"true"===t.isHomePage&&(this.getMainData(),this.getSearchJumpData()),this.handleHotSearchRuleScroll=n.default.debounce(this.handleHotSearchRuleScroll.bind(this),50),wx.setNavigationBarColor({frontColor:"#000000",backgroundColor:"#ffffff"}),c.on("search-movie-wish-status",(function(t){i.updateMovieWish(t)})),c.on("search-show-wish-status",(function(t){i.updateShowWish(t)})),c.on("search-cinema-follow-status",(function(t){i.updateCinemaMark(t)}))},onPageScroll:function(t){var e=t.scrollTop;this.scrollTop=e},initTabs:function(){var t=wx.getStorageSync("tabConfig");if(t){var e=t.abTest,i=t.tabArr,o=this.getScrollViewTop(e),a=o.searchAreaWidth,r=o.searchAreaHeight;this.setData({abTest:e,tabArr:i,activeTab:0,searchAreaWidth:a,searchAreaHeight:r})}},abTestRequest:function(){return c.request().get("/mmdb/search/integrated/tabs.json").timeout(3e3).query({uuid:c.$uuidV2,ci:c.getPropSafely("$location.city.id",c,0),channelId:c.channelId,version_name:c.version||"wallet-v1.0.0"}).host("api").decrawler().then((function(t){return t.body.data})).catch((function(t){return{abTest:{status:!0},tabs:S}}))},loadTabs:function(t){var e=this;return o(regeneratorRuntime.mark((function i(){var o;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(!e.abTestPromise){i.next=2;break}return i.abrupt("return",e.abTestPromise);case 2:o=t||e.abTestRequest(),e.abTestPromise=o.then((function(t){var i=t.tabs,o=void 0===i?[]:i,a=t.abTest,r=void 0===a?{}:a,n=!r||r.status,s=e.getScrollViewTop(n),c=s.searchAreaWidth,h=s.searchAreaHeight,d=wx.getStorageSync("tabConfig");d&&d.abTest===n&&JSON.stringify(d.tabArr)===JSON.stringify(o)||(e.setData({abTest:n,tabArr:o,activeTab:0,searchAreaWidth:c,searchAreaHeight:h}),wx.setStorageSync("tabConfig",{abTest:n,tabArr:o}))}));case 4:case"end":return i.stop()}}),i,e)})))()},getScrollViewTop:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],i=0,o=0,a=null;return"function"==typeof wx.getMenuButtonBoundingClientRect&&(a=wx.getMenuButtonBoundingClientRect())&&(i=c.px2rpx(a.left)-90,o=c.px2rpx(a.height)),e||wx.createSelectorQuery().select(".header-search").boundingClientRect((function(e){var i=e.height;a&&(i+=a.bottom),t.setData({scrollViewTop:c.px2rpx(i)})})).exec(),{searchAreaWidth:i,searchAreaHeight:o}},getStatusBarHeight:function(){var t=c.systemInfoSync(),e=t.windowWidth/750,i=t.statusBarHeight/e+86,o=this.data,a=o.correctionV2,r=o.correctionTypeV2;!a||1!==r&&2!==r||(i+=48),this.setData({switchBarFixedTop:i})},checkCor:function(t){var e=this,i=wx.createSelectorQuery(),o=this.scrollLeft||0;i.select(t).boundingClientRect((function(t){if(t){if(!e.windowWidth){var i=c.systemInfoSync();e.windowWidth=i.windowWidth}var a=(t.left+t.right)/2,r=e.data.scrollLeft;r=a>e.windowWidth/2?o+a-e.windowWidth/2:a<e.windowWidth/2?o-(e.windowWidth/2-a)>0?o-(e.windowWidth/2-a):0:o+0,e.setData({scrollLeft:r})}})).exec(),this.lineAnimation()},lineAnimation:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:300;this.lineSelector||(this.lineSelector=wx.createSelectorQuery().select(".tab-item-active")),this.lineAnimationData||(this.lineAnimationData=wx.createAnimation({duration:e,timingFunction:"ease",delay:0})),this.lineSelector.boundingClientRect((function(i){if(i){var o=i.left,a=i.width,r=o+(t.scrollLeft||0)+a/2-L/2-R+7;t.lineAnimationData?t.lineAnimationData.translateX(r).step():t.lineAnimationData=wx.createAnimation({duration:e,timingFunction:"ease",delay:0}).translateX(r).step(),t.setData({tabLineAnimation:t.lineAnimationData&&t.lineAnimationData.export()})}})).exec()},tabScroll:function(t){var e=t.detail.scrollLeft;this.scrollLeft=e,this.viewReport()},clickTab:function(t){var e=t.currentTarget.dataset,i=e.index,o=e.name;this.changeTab(i,o)},scrollToStickyTop:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.createSelectorQuery().selectAll(".anchor").boundingClientRect((function(i){if(i.length>=2){var o=i[1].top-i[0].top+2;t.setData(e,(function(){t.scrollTop>=o&&wx.pageScrollTo({scrollTop:o,duration:0,success:console.log,fail:console.log})}))}else t.setData(e)})).exec()},onShow:function(){var t=this;return o(regeneratorRuntime.mark((function e(){var i,o,a,r,n,s,h,d,l,u,f,p,g;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.data,o=i.showSuggestion,a=i.keyword,r=i.abTest,n=i.activeTab,s=i.tabArr,h=i.oldToken,d=void 0===h?"":h,l=i.oldMtToken,u=void 0===l?"":l,f=i.isLogin,e.prev=1,e.next=4,c.models.location.fetch(!0);case 4:e.next=9;break;case 6:e.prev=6,e.t0=e.catch(1),t.reportError(e.t0);case 9:o?t.getSearchHistory():r?(p=wx.getStorageSync("mytype")||"",t.isBottomRefresh=!1,wx.setStorageSync("mytype",""),p?"login"===p?f&&d!==c.$user.token&&[-1,0,14].includes(s[n].tabType)&&(t.setData({oldToken:c.$user.token}),t.integratedSearchWordForPaging(0,!1)({activeTab:0,keyword:a,loadType:"onShow"}),t.integratedSearchWordForPaging(0,!1)({activeTab:1,keyword:a,loadType:"onShow"}),t.integratedSearchWordForPaging(0,!1)({activeTab:4,keyword:a,loadType:"onShow"})):"link"===p&&f&&u!==t.getMtToken()&&[-1,14].includes(s[n].tabType)&&(t.setData({oldMtToken:t.getMtToken()}),t.integratedSearchWordForPaging(0,!1)({activeTab:0,keyword:a,loadType:"onShow"}),t.integratedSearchWordForPaging(0,!1)({activeTab:4,keyword:a,loadType:"onShow"})):[-1,6].includes(s[n].tabType)&&(t.integratedSearchWordForPaging(0,!1)({activeTab:0,keyword:a,loadType:"onShow"}),t.integratedSearchWordForPaging(0,!1)({activeTab:3,keyword:a,loadType:"onShow"}))):t.integratedSearchWord(0,!1,!0)(a),(g=c.store.get("refreshDrawHandle"))&&(t.drawHandleCheck("afterLogin",g),c.store.remove("refreshDrawHandle")),t.lineSelector=null,t.lineAnimationData=null;case 14:case"end":return e.stop()}}),e,t,[[1,6]])})))()},onHide:function(){this.unLoad("hide")},onUnload:function(){this.unLoad("unload")},unLoad:function(t){this.data.abTest&&"unload"!==t||(this.forceStopRain(),this.closeCouponDialog(),this.setData({activeTab:0,scrollLeft:0,lastPageScrollTop:0}),wx.pageScrollTo({scrollTop:0,duration:0}))},loadFont:function(){f(c.systemInfoSync().SDKVersion||"1.9.9","2.1.0")>=0&&wx.loadFontFace({family:"MaoYanHeiTi-H1-H1",source:'url("https://obj.pipi.cn/festatic/common/media/1664353112901-MaoYanHeiTi-H1.otf")'})},onInputConfirm:function(){var t=this,e=this.data,o=e.keyword,a=e.placeholder,r=e.searchIdx,n=e.searchType;this.setData({isDeleteHistory:!1,historyCollapsed:!0}),o?this.stats("b_cus5f2g6",{keyword:o,custom:{content:o}}):(this.setTag("movie",i({},this.val_cid,{bid:"b_movie_cqb0voo5_mc",keyword:a,type:n,index:r})),this.stats("b_movie_cqb0voo5_mc",{keyword:a,type:n,index:r}));var s=(c.models.location.get()||{}).city;if(s&&c.overseasCityIdList.includes(s.id)||"演出"!==o){o?this.searchAnimation(o,w.searchBtn,(function(e){e||t.quickJump(!0)})):this.quickJump(!0);var h=o.replace(/^\s*|\s*$/g,"");this.setSearchHistory(h||a)}else this.jumperShow()},onInputConfirmNew:function(){var t=this,e=this.data,o=e.keyword,a=e.placeholder,r=e.searchIdx,n=e.searchType,s=e.activeTab;this.setData({isDeleteHistory:!1,historyCollapsed:!0}),o?this.stats("b_cus5f2g6",{keyword:o,custom:{content:o}}):(this.setTag("movie",i({},this.val_cid,{bid:"b_movie_cqb0voo5_mc",keyword:a,type:n,index:r})),this.stats("b_movie_cqb0voo5_mc",{keyword:a,type:n,index:r}));var h=(c.models.location.get()||{}).city;if(h&&c.overseasCityIdList.includes(h.id)||"演出"!==o){o?this.searchAnimation(o,w.searchBtn,(function(e){e||t.quickJump(!0)})):this.quickJump(!0);var d=o.replace(/^\s*|\s*$/g,"");this.setSearchHistory(d||a),this.search||(this.search=this.integratedSearchWordForPaging(400)),this.search({activeTab:s,keyword:o,loadType:"confirm"})}else this.jumperShow()},setSearchAnimation:function(t,e,i){var o=this,a=this;this.setData({showRain:!0},(function(){a.rain.configRainAnimation(0,t,1,i).then((function(){a.stats("view","b_movie_rjkjwt78_mv",a.data.bidCustom),a.rain.queueAnimation((function(t){e!==v.noDialog?o.callbackTimer=setTimeout((function(){a.clickRainEle(null,"auto")}),t):o.callbackTimer=setTimeout((function(){o.setData({showRain:!1})}),t)}))}))}))},showEnvelopeDialog:function(){var t=this;this.stats("view","b_movie_ofrqc5br_mv",this.data.bidCustom),setTimeout((function(){t.couponDialog.show({titleText:"",isShowCloseBtn:!1})}),0)},forceStopRain:function(t){this.cancelDrawHandle=!0,this.callbackTimer&&clearTimeout(this.callbackTimer),this.data.showRain&&(this.rain.stopAnimation(),this.setData({showRain:!1}))},downloadFile:function(t){return c.wx2promiseify(wx.downloadFile,{url:t.replace("http:","https:")}).then((function(t){return t.tempFilePath}))},validateFile:function(t){var e=this;return Promise.all(t.map((function(t){return e.downloadFile(t)}))).catch((function(t){return e.reportError(t)}))},handleElementImgs:function(t,e){var i=t.filter((function(t){return t&&/\.(png|jpg|gif|jpeg|webp)/.test(t)}));return this.validateFile(i).then((function(t){t&&e(t)}))},handleSearchAnimationData:function(t,e){var i=this,o=t.elementImages,a=t.clickJump,n=t.coupon,s=void 0===n?{}:n,c=t.effectConfigId,h=t.movieId,d=t.effectType,l=t.dropTime;this.handleElementImgs(o,(function(t){if(t&&t.length){var o=i.data.keyword,n={keyword:o,custom:{movie_id:h,type:d,click:e,keyword:o,click_type:d}};switch(d){case v.common:i.setData({clickJump:a,effectType:d,bidCustom:n}),i.setSearchAnimation(t,d,l);break;case v.coupon:i.setData({effectType:d,bidCustom:n,couponInfo:r({},s,{effectConfigId:c}),couponInfoStr:JSON.stringify(r({},s,{effectConfigId:c}))}),i.setSearchAnimation(t,d,l);break;case v.noDialog:i.setData({effectType:d,bidCustom:n}),i.setSearchAnimation(t,d,l)}}}))},searchAnimation:function(t,e,i){var o=this;this.forceStopRain(),this.couponDialog&&this.couponDialog.hide(),wx.hideKeyboard(),t&&(this.cancelDrawHandle=!1,this.getEffectInfo(t).then((function(t){t||(t={});var a=t.effectType;t.dropTime&&0!=t.dropTime||(t.dropTime=6e3),Object.keys(t).length>0&&Object.values(v).includes(a)?(o.handleSearchAnimationData(t,e),i(!0)):i(!1)})).catch((function(t){o.reportError(t),i(!1)})))},closeRain:function(){var t=this;this.forceStopRain(),this.setData({showRain:!1},(function(){t.showEnvelopeDialog()}))},clickRainEle:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"click",i=this.data.effectType;switch("click"===e&&this.stats("b_movie_rjkjwt78_mc",this.data.bidCustom),i){case v.common:var o=this.data.clickJump||{},a=o.backgroundImg,r=o.buttonImg;a&&r&&this.closeRain();break;case v.coupon:this.drawHandleCheck(e);break;case v.noDialog:}},clickModalBtn:function(t){var e=(t.currentTarget.dataset||{}).url;if(e){var o=this.data.bidCustom;this.setTag("movie",i({},this.val_cid,r({bid:"b_movie_ofrqc5br_mc"},o.custom))),this.stats("b_movie_ofrqc5br_mc",o),c.goto(e)}},handleCouponData:function(t){var e=t.coupon,i=t.couponStatus;return r({},e,{couponStatus:i,couponStatusDesc:t.couponStatusDesc,isEmpty:i===m.empty})},drawHandleCheck:function(t,e){var i=this;c.$user.token?this.drawHandle(e):"click"===t&&(c.store.set("refreshDrawHandle",this.data.couponInfo),c.checkLogin({ignoreLogin:!0,warn:"添加想看前请先登录",success:function(){i.drawHandle()}}))},drawHandle:function(t){var e=this,i=t||this.data.couponInfo,o=i.projectId,r=i.effectConfigId;if(!this.drawHandleLoading)return this.drawHandleLoading=!0,new Promise((function(t,i){c.riskWrapper((function(t){var n=a(t,3),s=n[0],h=n[1],d=n[2];h.uuid=c.$uuidV2;var l=Date.parse(new Date)/1e3;c.request().post("/mmdb/core/effect/coupon.json").host("api").header({token:c.$user.token,openId:c.$user.openId,code:s.code,uuid:c.$uuidV2,"X-Channel-ID":c.channelId,"X-Fingerprint":d}).send({deviceInfoByQQ:h,time_stamp:l,cityId:c.getPropSafely("$location.city.id",c,0),clientType:c.clientType||"",wechatFingerprint:d,version:c.version,projectId:Number(o),effectConfigId:Number(r),userid:c.$user?c.$user.userId:null}).end().then((function(t){var i=t.body.data,o=void 0===i?{}:i,a=e.handleCouponData(o),r=a.backgroundImg,n=a.buttonImg,s=a.movieId,c=v.coupon;if(r&&n&&!e.cancelDrawHandle){var h=e.data.keyword;e.setData({couponInfo:a,effectType:c,bidCustom:{keyword:h,custom:{movie_id:s,type:c,keyword:h,click_type:c}}},(function(){e.closeRain()}))}e.drawHandleLoading=!1})).catch((function(t){i(t),e.drawHandleLoading=!1}))})).catch((function(t){i(t),e.drawHandleLoading=!1}))}))},getEffectInfo:function(t){return c.request().get("/mmdb/core/effect/info.json").query({keyword:t}).host("api").end().then((function(t){return t.body.data}))},closeCouponDialog:function(){this.couponDialog&&this.couponDialog.hide()},gotoReputationPage:function(){var t=this.data.intent.intentUrl;t&&c.goto(t)},clearKeyword:function(){for(var t=this.data.tabArr,e=void 0===t?[]:t,i=0;i<e.length;i++)e[i].paging=M,e[i].results=[],e[i].oldKeyword="",e[i].isShowAllTour=!1,[0,3].includes(i)&&(this["isShowAllTour_"+i]=!1);this.setData({keyword:"",tabArr:e}),this.showSuggestion()},getMtToken:function(){return wx.getStorageSync("mtAuthToken")||""},showSuggestion:function(){this.setData({showSuggestion:!0,results:[],correctionV2:"",correctionTypeV2:0})},getKeyword:function(t){this.forceStopRain();var e=t.detail.value,i=this.data,o=i.activeTab,a=i.abTest;if(i.tabArr,this.setData({keyword:e,hasResults:!0}),"9527lxmy"===e){var r=Math.random().toString().slice(2,8);h.debug(!0,{code:r}),wx.showToast({title:"灵犀埋点验证已开启，验证码："+r,icon:"none",duration:5e3})}this.search||(this.search=a?this.integratedSearchWordForPaging(400):this.integratedSearchWord(400)),a?this.search({activeTab:o,keyword:e,loadType:"keyboard"}):this.search(e),0===e.length&&this.showSuggestion()},onPosterChagne:function(t){this.setData({current:t})},popOpen:function(t){var e=t.currentTarget.dataset,i=e.type,o=e.movieid,a=e.gotourl;"video"===i?c.goto(a):"movie"===i&&c.goto("/pages/movie/movie?movieId="+o)},integratedSearchWord:function(t){var e=this,i=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=arguments.length>2&&void 0!==arguments[2]&&arguments[2],a=this.data.isShowAllTour,n=void 0,s=void 0;return W=this.getSearchId(),this.setData({searchId:W}),function(c){o||(a=!1);var h=s=Math.random();n&&clearTimeout(n),n=setTimeout((function(){c&&D({keyword:c,stype:y[e.options.type].stypes_v1,iscorrected:i,almtype:1}).then((function(t){if(h===s){var i=!1,o=t.correctionV2?t.correctionV2:c,n=t.data&&t.data.map((function(t){if(y[t.type]){var e=y[t.type].format;t.list=t.list.slice(0,3);var n=t.list.length;return i||(i=n>0),2===t.type&&t.list.map((function(t){t.promotionTag=[],t.promotionTag=t.longLabels&&t.longLabels.length>0?t.longLabels.map((function(t){return{tag:t.label,tagColor:t.color,content:t.activity}})):[],t.platformActivityTag&&t.promotionTag.push({tag:"惠",tagColor:"#FF9900",content:t.platformActivityTag})})),6===t.type&&t.extraInfo&&(t.extraInfo.tourCard&&(t.extraInfo.tourCard=I(t.extraInfo.tourCard,c,a),a||(a=t.extraInfo.tourCard.isShowAllProject)),t.extraInfo.wishCard&&(t.extraInfo.wishCard=_(t.extraInfo.wishCard,c))),r({},t,{showCount:n,list:e(t.list,o,6==t.type&&"wxwallet_search")})}}));t.intent&&0===t.intent.styleType&&(t.intent.nm=k(t.intent.sentence,t.intent.intentPrompt)),e.setData({results:n||[],hasResults:i,showSuggestion:!1,isShowAllTour:a,correctionV2:t.correctionV2,correctionTypeV2:t.correctionTypeV2,intent:t.intent},(function(){e.viewReport()})),e.stats("view","b_lnhc7ty0",{keyword:c,correction:t.correctionV2,correction_type:t.correctionTypeV2,request_stypes:t.buriedPoint?t.buriedPoint.requestStypes:[],return_list:t.buriedPoint?t.buriedPoint.returnList:[],page_no:0,custom:{search_id:W,correction:t.correctionV2,correction_type:t.correctionTypeV2}})}}))}),t)}},integratedSearchWordForPaging:function(t){var i=this,o=arguments.length>1&&void 0!==arguments[1]&&arguments[1],a=void 0,n=void 0;return W=this.getSearchId(),this.setData({searchId:W}),function(s){var h=n=Math.random();a&&clearTimeout(a),a=setTimeout((function(){var t=s.activeTab,a=void 0===t?0:t,d=s.keyword,l=void 0===d?"":d,u=s.loadType,f=i.data.tabArr,p=f[a],g=p.paging,m=void 0===g?M:g,v=p.results,w=void 0===v?[]:v,b=p.oldKeyword,T=p.tabType,S=p.stype,D=p.isShowAllTour;"changeTab"!==u||b!==l?("onShow"===u&&[-1,6,14].includes(T)?(m={offset:0,limit:w[0]&&w[0].list?w[0].list.length:10,total:0,hasMore:!1},w=[]):"loadMore"!==u&&(m=M,w=[]),l&&("keyboard"!==u&&"onShow"!==u&&wx.showLoading(),A({keyword:l,stype:S,iscorrected:o,almtype:1,abStatus:1,offset:m.offset||0,limit:m.limit||10,mtAccessToken:i.getMtToken()}).then((function(t){if(m.limit=10,h===n){for(var o=t.correctionV2?t.correctionV2:l,s=[],d=0;d<t.data.length;d++){var p=t.data[d];if(y[p.type]){var g=y[p.type].format;if(0===a&&(p.list=p.list.slice(0,3)),2===p.type&&p.list.map((function(t){t.promotionTag=[],t.promotionTag=t.longLabels&&t.longLabels.length>0?t.longLabels.map((function(t){return{tag:t.label,tagColor:t.color,content:t.activity}})):[],t.platformActivityTag&&t.promotionTag.push({tag:"惠",tagColor:"#FF9900",content:t.platformActivityTag})})),6===p.type&&p.extraInfo&&0===m.offset){if(p.extraInfo.tourCard){var v=D||i["isShowAllTour_"+a];p.extraInfo.tourCard=I(p.extraInfo.tourCard,l,v),v||(f[a].isShowAllTour=p.extraInfo.tourCard.isShowAllProject)}p.extraInfo.wishCard&&(p.extraInfo.wishCard=_(p.extraInfo.wishCard,l)),p.extraInfo.brandInfos&&p.extraInfo.brandInfos.length>0&&(p.extraInfo.brandInfos=x(p.extraInfo.brandInfos,l),p.extraInfo.brand={originList:[].concat(e(p.extraInfo.brandInfos)),list:[p.extraInfo.brandInfos[0]],hasMore:p.extraInfo.brandInfos.length>1,offset:1})}s.push(r({},p,{list:g(p.list,o,6==p.type&&"wxwallet_search")}))}}t.intent&&0===t.intent.styleType&&(t.intent.nm=k(t.intent.sentence,t.intent.intentPrompt));var b={total:m.total||0,limit:m.limit||10,offset:m.offset||0,hasMore:!1};if(0!==a)if(s.length>0){var T=s[0];T.list.length>0&&(b.total=T.total,b.offset+=T.list.length,T.list.length===m.limit&&b.offset+1<b.total?b.hasMore=!0:b.hasMore=!1),w.length>0&&(s[0]=r({},w[0],{list:[].concat(e(w[0].list),e(T.list))}))}else w.length>0&&s.push(r({},w[0]));i.setData({showSuggestion:!1,correctionV2:t.correctionV2,correctionTypeV2:t.correctionTypeV2,intent:t.intent},(function(){wx.createSelectorQuery().select(".main-top").boundingClientRect((function(e){var o=e.height;if("function"==typeof wx.getMenuButtonBoundingClientRect){var n=wx.getMenuButtonBoundingClientRect();n&&(o+=n.bottom)}var h=i.data.tabArr;h[a]=r({},h[a],{results:s,oldKeyword:l,paging:b,isResultEmpty:0==s.length}),i.setData({tabArr:h,scrollViewTop:c.px2rpx(o)},(function(){"onShow"!==u&&setTimeout((function(){i.viewReport()}),0)})),i.stats("view","b_lnhc7ty0",{keyword:l,correction:t.correctionV2,correction_type:t.correctionTypeV2,request_stypes:t.buriedPoint?t.buriedPoint.requestStypes:[],return_list:t.buriedPoint?t.buriedPoint.returnList:[],page_no:0,custom:{search_id:W,correction:t.correctionV2,correction_type:t.correctionTypeV2}})})).exec()}))}i.isBottomRefresh=!1,"keyboard"!==u&&wx.hideLoading()})))):i.isBottomRefresh=!1}),t)}},updateMovieWish:function(t){for(var e=t.movieId,i=t.wishStatus,o=this.data.tabArr,a=0;a<o.length;a++){var r=o[a];if(-1===r.tabType||0===r.tabType)for(var n=r.results||[],s=0;s<n.length;s++)if(0===n[s].type)for(var c=n[s].list||[],h=0;h<c.length;h++)c[h].id==e&&(c[h].wishst=i)}this.setData({tabArr:o})},updateShowWish:function(t){this.updateWishStatus(t)},updateWishStatus:function(t){for(var e=t.celebrityId,i=t.cityId,o=t.wishStatus,a=this.data.tabArr,r=0;r<a.length;r++){var n=a[r];if(-1===n.tabType||6===n.tabType)for(var s=n.results||[],c=0;c<s.length;c++)if(6===s[c].type){var h=(s[c]||{}).extraInfo,d=void 0===h?{}:h,l=d.wishCard,u=d.tourCard;if(l&&l.celebrityId===e)for(var f=l.cityInfos,p=void 0===f?[]:f,g=0;g<p.length;g++)p[g].cityId==i&&(p[g].wishStatus=o);if(u&&u.celebrityId===e)for(var y=u.inPreProjectInfos,m=void 0===y?[]:y,v=0;v<m.length;v++)m[v].cityId==i&&(m[v].wishStatus=o)}}this.setData({tabArr:a})},updateCinemaMark:function(t){for(var e=t.cinemaId,i=t.followStatus,o=this.data.tabArr,a=0;a<o.length;a++){var r=o[a];if(-1===r.tabType||2===r.tabType)for(var n=r.results||[],s=0;s<n.length;s++)if(2===n[s].type)for(var c=n[s].list||[],h=0;h<c.length;h++)c[h].id==e&&(c[h].follow=i)}this.setData({tabArr:o})},onScrollToLower:function(t){if(!this.isBottomRefresh){this.isBottomRefresh=!0;var e=this.data,i=e.activeTab,o=e.tabArr,a=e.keyword,r=e.isLogin,n=o[i],s=n.paging;if(14===n.tabType&&!r)return void this.doLogin({currentTarget:{dataset:{mytype:"login"}}});s.hasMore&&(this.tabSearchList||(this.tabSearchList=this.integratedSearchWordForPaging(0)),this.tabSearchList({activeTab:i,keyword:a,loadType:"loadMore"}))}},tapAll:function(t){var e=t.currentTarget.dataset.stype;this.setTag("movie",i({},this.val_cid,{bid:"b_18mmt194",keyword:this.data.keyword,stype:e,style:e})),this.stats("b_18mmt194",{keyword:this.data.keyword,custom:{keyword:this.data.keyword,search_id:W,stype:e,style:e}}),this.handleNextTap()},gotoSubTab:function(t){var e=t.currentTarget.dataset.type,i=this.data.tabArr,o=void 0,a=void 0;i.forEach((function(t,i){t.tabType===e&&(o=i,a=t.name)})),this.changeTab(o,a)},getMoreBrands:function(t){for(var i=this,o=this.data,a=o.tabArr,r=a[o.activeTab].results,n=void 0===r?[]:r,s=0;s<n.length;s++)if(6===n[s].type&&n[s].extraInfo&&n[s].extraInfo.brand){var c=n[s].extraInfo.brand||{},h=c.originList,d=c.list,l=c.offset,u=h.slice(l,l+10);d.push.apply(d,e(u)),n[s].extraInfo.brand.list=d,n[s].extraInfo.brand.offset=l+10,n[s].extraInfo.brand.hasMore=d.length<h.length,this.setData({tabArr:a},(function(){setTimeout((function(){i.viewReport()}),0)}))}},changeTab:function(t,e){var i=this,o=this.data,a=o.activeTab,r=o.tabArr,n=o.keyword;r.length&&(this.setData({lastPageScrollTop:0}),a!==t&&this.setData({activeTab:t},(function(){i.tabSearchList||(i.tabSearchList=i.integratedSearchWordForPaging(200)),i.tabSearchList({activeTab:t,keyword:n,loadType:"changeTab"}),i.checkCor(".head-item"+t),i.scrollToStickyTop({activeTab:t}),i.lineAnimation()})))},jumpBefore:function(t){var e=t.currentTarget.dataset,i=e.url;e.viewAll&&this.tapAll(t),this.data.isLogin?c.goto(i):this.goToLogin(t)},doLogin:function(t){var e=t.currentTarget.dataset.mytype;e&&wx.setStorageSync("mytype",e),this.goToLogin({currentTarget:{dataset:{}}})},onTapNaviNew:function(t){var e=t.currentTarget.dataset.mytype;e&&wx.setStorageSync("mytype",e),this.onTapNavi(t)},onTapNaviPlay:function(t){var e=t.currentTarget.dataset,i=e.mytype,o=e.url,a=e.entertainmenttype;i&&wx.setStorageSync("mytype",i),2===a?wx.navigateTo({url:"/pages/mt/webview?checkMyMiniLogin=1&f_ci=1&url="+encodeURIComponent(o)}):this.onTapNavi(t)},tapItem:function(t){var e=t.currentTarget.dataset,o=e.item,a=e.index,r=e.stype,n=e.isCelebrity,s=e.parentIndex,c=o.id,h=o.type,d=a;if(this.setTag("movie",i({},this.val_cid,{bid:"b_9rd2o0ep",keyword:this.data.keyword,position:a,stype:r,style:r,id:o.id})),s>0)for(var f=0;f<=s;f++){var p=this.data.results[f],g=p.showCount,y=p.extraInfo,m=y&&y.celebrityInfo&&y.celebrityInfo.length>0?y.celebrityInfo:null;s>f?(d+=g,d+=m?m.length:0):n&&(d+=g)}else n&&(d+=this.data.results[0].showCount);if(this.stats("b_9rd2o0ep",{keyword:this.data.keyword,custom:{search_id:W,position:a,stype:r,style:r,id:o.id,item_id:o.id,keyword:this.data.keyword,all_position:d}}),2===h){var v=o.vipTag?o.coupon?"card&package":"card":o.coupon?"package":"";this.stats("b_movie_mgmg4x49_mc",{custom:{activity_name:v},cinemaid:c,index:a})}var w={type:h=u[h]};switch(h){case 1:w.movieId=c;break;case 5:w.celebrityId=c;break;case 10:w.showProjectId=c}this.handleNextTap(),l(w)},tapItemNew:function(t){var e=t.currentTarget.dataset,o=e.item,a=e.index,r=e.stype,n=e.parentIndex,s=o.id,c=o.type,h=a;if(this.setTag("movie",i({},this.val_cid,{bid:"b_9rd2o0ep",keyword:this.data.keyword,position:a,stype:r,style:r,id:o.id})),n>0)for(var d=0;d<=n;d++){var f=(this.data.results[d]||{}).extraInfo,p=f&&f.celebrityInfo&&f.celebrityInfo.length>0?f.celebrityInfo:null;n>d&&(h+=p?p.length:0)}var g="",y="";if(1===r?g=1===o.renderStyle?2:1:5===r&&(g=o.groupPurchase||o.saleTags?4:3,y=o.categoryId),this.stats("b_9rd2o0ep",{keyword:this.data.keyword,custom:{search_id:W,position:a,stype:r,style:r,id:o.id,item_id:o.id,keyword:this.data.keyword,all_position:h,card_type:g,performance_type:y}}),2===c){var m=o.vipTag?o.coupon?"card&package":"card":o.coupon?"package":"";this.stats("b_movie_mgmg4x49_mc",{custom:{activity_name:m},cinemaid:s,index:a})}var v={type:c=u[c]};switch(c){case 1:v.movieId=s;break;case 5:v.celebrityId=s;break;case 10:v.showProjectId=s}this.handleNextTap(),l(v)},getSearchId:function(){return Math.random().toString(32).substr(2,6)+"_"+(new Date).getTime()+"_"+(c.$uuidV2?c.$uuidV2:0)},handleNextTap:function(){var t=this.data,e=t.keyword,i=t.hasResults,o=e.replace(/^\s*|\s*$/g,"");o&&i&&this.setSearchHistory(o)},onInputFocus:function(){this.setData({isDeleteHistory:!1})},toggleDelete:function(){var t=!this.data.isDeleteHistory;this.setData({isDeleteHistory:t,historyCollapsed:!0}),this.stats("b_movie_5279s5ay_mc",{custom:{stype:t?0:1}})},handleDeleteAll:function(){this.setData({history:[],delHistory:[],bakHistory:[],isDeleteHistory:!1,historyCollapsed:!0}),c.set(this.searchHistoryKey,[]),this.stats("b_movie_5279s5ay_mc",{custom:{stype:2}})},setSearchHistory:function(t){var i=[].concat(e(this.data.bakHistory)),o=i.indexOf(t);0!==o&&(-1!==o&&i.splice(o,1),i.unshift(t),this.handleHistory(i))},getSearchHistory:function(){var t=c.get(this.searchHistoryKey);t&&this.handleHistory(t)},delSearchHistory:function(t){var i=t.currentTarget.dataset.value,o=[].concat(e(this.data.bakHistory)),a=o.indexOf(i);o.splice(a,1),this.handleHistory(o),this.stats("b_movie_a9kpvh9c_mc")},handleHistory:function(t){var e=this;if(t&&t.length<=2){var i=[t];this.setData({history:i,delHistory:i,bakHistory:t}),c.set(this.searchHistoryKey,t)}else this.setData({bakHistory:t}),wx.nextTick((function(){var i=wx.createSelectorQuery().in(e);i.selectAll(".bak-history .history-item-wrapper").boundingClientRect(),e.historyContentWith||i.selectAll(".bak-history .history-content-inner").boundingClientRect(),i.exec((function(i){if(!e.historyContentWith&&i[1]&&i[1][0]&&(e.historyContentWith=i[1][0].width),e.historyContentWith){for(var o=[[]],a=[[]],r=i[0],n=r.length,s=Math.ceil(r[n-1].width),h=Math.ceil(r[n-2].width),d=0,l=0,u=0,f=0,p=null,g=!1,y=0;y<n-2;y++){var m=Math.ceil(r[y].width);if((l+=m)>e.historyContentWith){if(1===d&&l-m+h>e.historyContentWith&&(g=!0),l=m,5==(d+=1)){o[4].pop(),p=t.slice(0,y-1);break}o[d]=[]}o[d].push(t[y]),(f+=m+s)>e.historyContentWith&&(f=m+s,a[u+=1]=[]),a[u].push(t[y])}e.setData({history:o,delHistory:a,bakHistory:p||t,isLine2HideLastItem:g},(function(){e.viewReport()})),c.set(e.searchHistoryKey,p||t)}}))}))},handleHistoryCollapsed:function(){var t=!this.data.historyCollapsed;this.setData({historyCollapsed:t}),this.stats("b_movie_zvotamj7_mc",{custom:{stype:t?1:0}})},tapToSearch:function(t){var e=this,o=this.data,a=o.correctionV2,r=o.correctionTypeV2,n=o.placeholder,s=o.isDeleteHistory,h=o.focus,d=o.abTest,l=o.activeTab,u=t.currentTarget.dataset,f=u.keyword,p=u.iscorrected;s||(this.focusTimer&&clearTimeout(this.focusTimer),h&&this.setData({focus:!1}),"true"===p&&this.stats("b_3bnm2cbj",{keyword:this.data.keyword,correction:a,correction_type:r||0,click_keyword:f,custom:{search_id:W,correction:a,correction_type:r||0,click_keyword:f}}),this.setData({keyword:f,showSuggestion:!1}),this.searchAnimation(f,w.history,(function(t){if(setTimeout((function(){e.setData({focus:!1})}),500),t)d?e.integratedSearchWordForPaging(0,"true"===p)({activeTab:l,keyword:f,loadType:"history"}):e.integratedSearchWord(0,"true"===p)(f);else if(n===f||e.quickJumpMap[f])e.quickJump();else{var i=(c.models.location.get()||{}).city;if(!(i&&c.overseasCityIdList.includes(i.id)||"演出"!==f))return void e.jumperShow();d?e.integratedSearchWordForPaging(0,"true"===p)({activeTab:l,keyword:f,loadType:"history"}):e.integratedSearchWord(0,"true"===p)(f)}})),this.setSearchHistory(f),this.setTag("movie",i({},this.val_cid,{bid:"b_movie_jygw6dgz_mc"})),this.stats("b_movie_jygw6dgz_mc",{keyword:f}))},onActorClick:function(t){var e=this.data.keyword,i=t.currentTarget.dataset.url;this.setSearchHistory(e),i&&s.default.jumpPageOrWeb(i)},onBrandClick:function(t){var e=this.data.keyword,i=t.currentTarget.dataset.id;this.setSearchHistory(e),wx.setStorageSync("mytype","link"),c.goto("/pages/showsubs/brand/detail/index?id="+i)},onOtherCityClick:function(t){var e=this.data,i=e.keyword,o=e.isLogin,a=t.currentTarget.dataset.url;this.setSearchHistory(i),o?s.default.jumpPageOrWeb(a):this.goToLogin({currentTarget:{dataset:{}}})},onShowAllProjectClick:function(t){var e=t.currentTarget.dataset.index,i=this.data.results,o=i[e].extraInfo.tourCard,a=o.projectInfos,r=o.inPreProjectInfos,n=void 0===r?[]:r;i[e].extraInfo.tourCard.showProjectList=a,i[e].extraInfo.tourCard.showPreProjectList=n,this.setData({results:i,isShowAllTour:!0})},onShowAllProjectClickNew:function(t){var e=t.currentTarget.dataset.index,i=this.data,o=i.tabArr,a=i.activeTab,r=o[a].results,n=r[e].extraInfo.tourCard,s=n.projectInfos,c=n.inPreProjectInfos,h=void 0===c?[]:c;o[a].isShowAllTour=!0,this["isShowAllTour_"+a]=!0,r[e].extraInfo.tourCard.showProjectList=s,r[e].extraInfo.tourCard.showPreProjectList=h,this.setData({tabArr:o})},onAddWishClick:function(t){var e=this,i=this.data,o=i.results,a=i.keyword,r=i.abTest,n=t.currentTarget.dataset,s=n.celebrity_id,h=n.wish_status,d=n.ci,l=n.result_index,u=n.index,f=n.type,p=n.tour_id;if(this.setSearchHistory(a),c.$user&&c.$user.token){var g=h===b.wished?"cancelWish":"addWish";C(g,s,d,p).then((function(t){if((t||{}).success){var i=h===b.wished?b.unwished:b.wished;if(r){var a={celebrityId:s,cityId:d,wishStatus:i};e.updateWishStatus(a)}else"tour"===f?o[l].extraInfo.tourCard.showPreProjectList[u].wishStatus=i:o[l].extraInfo.wishCard.cityInfos[u].wishStatus=i;i===b.wished&&e.toast("想看成功，已为您反馈心愿",1500),r||e.setData({results:o})}else e.reportError({res:t,message:"大搜页 许愿卡 "+g+" 想看接口异常"}),h===b.unwished&&e.toast("想看失败，请稍后再试",1500)})).catch((function(t){e.reportError({err:t,message:"大搜页 许愿卡 "+g+" 想看接口异常"}),h===b.unwished&&e.toast("想看失败，请稍后再试",1500)}))}else this.goToLogin(t)},toggleWishFromComing:function(t){var e=this,i=t.currentTarget.dataset,o=i.wishst,a=i.movieid,r=i.index,n=(i.subindex,i.showst),s=this.data.results.filter((function(t){return 0===t.type}))[0].list;c.checkLogin({warn:"添加想看前请先登录",success:function(){var t={userId:c.$user.id,token:c.$user.token,type:1^o,business:2,clientType:"touch"},i=t.type?"已标记想看":"已取消想看";H({method:t.type?"post":"delete",movieId:a,type:t.type,showst:n,bid:"b_movie_6t1uwdyu_mc"}).then((function(o){if((o.data||{}).id===a){var n=s[r];n.wishst=t.type,t.type?n.wish++:n.wish--,e.setData({results:e.data.results}),wx.hideToast(),wx.showToast({title:i,icon:"success",duration:1e3})}})).catch((function(t){e.reportError(t)}))}})},toggleWishFromComingNew:function(t){var e=this,i=t.currentTarget.dataset,o=i.wishst,a=i.movieid,r=i.index,n=i.showst,s=i.mytype;if(s&&wx.setStorageSync("mytype",s),this.data.isLogin){var h={userId:c.$user.id,token:c.$user.token,type:1^o,business:2,clientType:"touch"},d=h.type?"已标记想看":"已取消想看";H({method:h.type?"post":"delete",movieId:a,type:h.type,showst:n,bid:"b_movie_6t1uwdyu_mc"}).then((function(t){if((t.data||{}).id===a){for(var i=e.data,o=i.tabArr,n=o[i.activeTab].results,s=0;s<n.length;s++){var c=n[s];if(0===c.type){c.list[r].wishst=h.type,c.list[r].wish+=h.type?1:-1;break}}e.setData({tabArr:o}),wx.hideToast(),wx.showToast({title:d,icon:"success",duration:1e3})}}))}else this.goToLogin(t)},imgLoadError:function(t){this.setData({tagImgShow:!1})},quickJump:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=this.data,i=e.keyword,o=e.placeholder,a=e.link,r=e.movieId,s=e.searchUrl,h=i.replace(/^\s*|\s*$/g,"");if(h&&o!==h||!(a||s||r))this.quickJumpMap[h]&&c.goto(this.quickJumpMap[h]);else{if(a){var d=c.get("mytKeywords")||[];d.includes(o)||d.push(o),c.set("mytKeywords",d,{expires:n.default.getTodayLastSecond()})}t&&this.stats("b_movie_vovvu6oj_mc",{keyword:o,custom:{content:o}});var l=a||s;c.goto(l||"/pages/movie/movie?movieId="+r)}},jumperShow:function(){c.goto("/pages/show/index/index")},doNothing:function(){},getMainData:function(){var t=this;return o(regeneratorRuntime.mark((function e(){var i,o,r,n,s;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([t.getBannerAdvert(),t.getHotSearch(),t.getNotification()]);case 2:i=e.sent,o=a(i,3),r=o[0],n=o[1],(s=o[2])&&s.notification?t.setData({notificationData:s,bannerAdvertData:null,hotSearchData:{}}):t.setData({notificationData:null,bannerAdvertData:r,hotSearchData:n});case 8:case"end":return e.stop()}}),e,t)})))()},getBannerAdvert:function(){return new Promise((function(t){P.fetch({positionIds:2524},(function(e){t(e[0])})).catch((function(){return t(null)}))}))},clickBannerAdvert:function(){var t=this.data.bannerAdvertData;t.link&&c.goto(t.link),this.setTag("movie",i({},this.val_cid,{bid:"b_movie_goypdr67_mc",positionId:2524,tag_id:t.showAdLabel?1:0})),this.stats("b_movie_goypdr67_mc",{custom:{positionId:2524,tag_id:t.showAdLabel?1:0}})},closeBannerAdvert:function(){var t=new Date,e=new Date;e.setHours(23,59,59,999),c.set("hide_search_banner_advert",!0,{expires:(e-t)/1e3}),this.setData({hideBannerAdvert:!0}),this.stats("b_movie_qq1hg7pn_mc",{custom:{positionId:2524,tag_id:this.data.bannerAdvertData.showAdLabel?1:0}})},getHotSearch:function(){var t=c.getPropSafely("$location.city.id",c,0);return c.request().get("/mmdb/core/hot/search/ranking.json").query({ci:t,channelId:c.channelId}).header({"content-type":"application/json"}).host("api").end().then((function(t){return t.body})).then((function(t){var e=t.data;return t.success&&e?e:{}})).catch((function(){}))},handleHotSearchRuleDialog:function(){var t=this,e=!this.data.showHotSearchRuleDialog;this.setData({showHotSearchRuleDialog:e},(function(){e&&!t.hasCalcDialog&&(t.hasCalcDialog=!0,setTimeout((function(){var e=wx.createSelectorQuery().in(t);e.select(".hot-search-rule-content-wrapper").boundingClientRect(),e.select(".hot-search-rule-content").boundingClientRect(),e.exec((function(e){e[0].height<e[1].height&&(t.ruleWrapperHeight=e[0].height,t.setData({showHotSearchRulePlaceholder:!0}))}))}),100))}))},handleHotSearchRuleScroll:function(t){var e=t.detail,i=e.scrollHeight,o=e.scrollTop;this.setData({showHotSearchRulePlaceholder:this.ruleWrapperHeight+o+2<i})},clickHotRanking:function(t){var e=t.currentTarget.dataset.url;e&&c.goto(e)},getNotification:function(){return c.request().get("/mmdb/support/entrance/notification.json").query({position:2}).header({"content-type":"application/json",channelId:c.channelId}).host("api").end().then((function(t){return t.body})).then((function(t){var e=t.data;return t.success&&e?e:null})).catch((function(){return null}))},clickNotification:function(){var t=this.data.notificationData;t.schema&&c.goto(t.schema)},getSearchJumpData:function(){var t=this;this.quickJumpMap={},P.fetch({positionIds:2528},(function(e){e.length&&e.forEach((function(e){e.materialItems&&e.materialItems[0]&&e.materialItems[0].value&&(t.quickJumpMap[e.materialItems[0].value]=e.link)}))}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/search/index.js'});require("pages/search/index.js");$gwx4_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_5 || [];
function gz$gwx4_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-bottom'])
Z([a,[3,'height: '],[[7],[3,'menuButtonHeight']],[3,'px; max-height: '],[[7],[3,'menuButtonHeight']],[3,'px']])
Z([[7],[3,'showBackImage']])
Z([3,'back'])
Z([3,'back-container'])
Z(z[2])
Z([[7],[3,'abTest']])
Z([3,'nav-center'])
Z([a,[3,'max-height: '],z[1][2],z[1][5]])
Z([[2,'!'],[[7],[3,'abTest']]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_5=true;
var x=['./pages/search/navigation/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_5_1()
var t5R=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,2,e,s,gg)){e6R.wxVkey=1
var o8R=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var x9R=_v()
_(o8R,x9R)
if(_oz(z,5,e,s,gg)){x9R.wxVkey=1
}
x9R.wxXCkey=1
_(e6R,o8R)
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,6,e,s,gg)){b7R.wxVkey=1
var o0R=_mz(z,'slot',['class',7,'style',1],[],e,s,gg)
_(b7R,o0R)
}
else{b7R.wxVkey=2
var fAS=_v()
_(b7R,fAS)
if(_oz(z,9,e,s,gg)){fAS.wxVkey=1
}
fAS.wxXCkey=1
}
e6R.wxXCkey=1
b7R.wxXCkey=1
_(r,t5R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/navigation/_index.wxml'] = [$gwx4_XC_5, './pages/search/navigation/_index.wxml'];else __wxAppCode__['pages/search/navigation/_index.wxml'] = $gwx4_XC_5( './pages/search/navigation/_index.wxml' );
	;__wxRoute = "pages/search/navigation/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/navigation/_index.js";define("pages/search/navigation/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{navigationText:{type:String,value:""},showBackImage:Boolean,abTest:Boolean},attached:function(){var e=this;setTimeout((function(){var n=0,r=0,o=0;if("function"==typeof wx.getMenuButtonBoundingClientRect){var i=wx.getMenuButtonBoundingClientRect();i&&(n=t.px2rpx(i.height+i.top),o=i.height,r=t.px2rpx(i.width+13))}var a={customHeight:n,menuButtonWidth:r,menuButtonHeight:o,isIphone:t.isIphone,showBackImage:getCurrentPages().length>1||e.data.showBackImage};e.setData(a)}),100)},methods:{back:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,i){try{var a=e[o](i),u=a.value}catch(t){return void n(t)}if(!a.done)return Promise.resolve(u).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(u)}("next")}))}}(regeneratorRuntime.mark((function n(){var r;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e.clicked){n.next=2;break}return n.abrupt("return");case 2:r=getCurrentPages().length>1?-1:"/pages/movie/index",t.goto(r),e.clicked=!1;case 5:case"end":return n.stop()}}),n,e)})))()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/search/navigation/_index.js'});require("pages/search/navigation/_index.js");$gwx4_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_6 || [];
function gz$gwx4_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_6=true;
var x=['./pages/search/wechat.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_6_1()
var hCS=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
hCS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/wechat.wxml'] = [$gwx4_XC_6, './pages/search/wechat.wxml'];else __wxAppCode__['pages/search/wechat.wxml'] = $gwx4_XC_6( './pages/search/wechat.wxml' );
	;__wxRoute = "pages/search/wechat";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/wechat.js";define("pages/search/wechat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({val_cid:"c_movie_lubwhlhp",onLoad:function(a){var i=this;console.log(a);var t=a.widgetData?this.getWidgetParam("widgetData",a):null,o=this.getWidgetParam("wxParamData",a),n=t?t.data_type:"";if(t){var r=t[n+"_data"];return this.jump(n,r)}var c="北京",d="",m="";o.slot_list.forEach((function(e){var a=e.key,i=e.value;"city"===a&&(c=i),"movie_name"===a&&(d=i),"cinema_name"===a&&(m=i)})),this.loading(),e.request().get("/wxapp/search").query({city:c,movie_name:d,cinema_name:m}).end().then((function(e){var a=e.body.data_type,t=e.body[a+"_data"];i.jump(a,t)}))},isEncodeJson:function(e){return"string"==typeof e&&"%"===e.trim()[0]},getWidgetParam:function(e,a){return"query"===e?"wxSearchQuery"in a?decodeURIComponent(a.wxSearchQuery):a.query:a[e]&&("widgetData"===e||"wxParamData"===e||"data"===e)?this.isEncodeJson(a[e])?JSON.parse(decodeURIComponent(a[e])):JSON.parse(a[e]):void 0},jump:function(e,a){var i=a.movie_id,t=void 0===i?"":i,o=a.cinema_id,n=void 0===o?"":o,r=a.movie_city,c=void 0===r?"":r,d=a.movie_city_id,m=void 0===d?"":d;"movie"===e&&t?wx.redirectTo({url:"/pages/movie/movie?movieId="+t+"&cityId="+m+"&cityName="+c+"&utm_source=wechat_search"}):"cinema"===e&&n&&wx.redirectTo({url:"/pages/cinemasub/cinema?cinemaId="+n+"&movieId="+t+"&utm_source=wechat_search"})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/search/wechat.js'});require("pages/search/wechat.js");