var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['tech_superarticle/pages/comment/comment.json'] = {"backgroundColor":"#ffffff","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/dashang/dashang.json'] = {"navigationBarBackgroundColor":"#E04847","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/detail/detail.json'] = {"backgroundColor":"#f2f2f2","usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/list/list.json'] = {"navigationBarTitleText":"看一看","backgroundColor":"#f2f2f2","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#FFFFFF","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['tech_superarticle/pages/tousu/tousu.json'] = {"navigationBarBackgroundColor":"#f2f2f2","navigationBarTextStyle":"black","navigationBarTitleText":"投诉","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./tech_superarticle/pages/detail/detail.wxml"]=["./tech_superarticle/pages/templates/view-cell.wxml","./utils/wxParse.wxml",];__WXML_DEP__["./tech_superarticle/pages/list/list.wxml"]=["./tech_superarticle/pages/templates/view-cell.wxml",];;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['__COMMON__',['tech_superarticle/pages/templates/view-cell',]],['tech_superarticle/chunk_0',['tech_superarticle/pages/comment/comment',]],['tech_superarticle/chunk_1',['tech_superarticle/pages/dashang/dashang',]],['tech_superarticle/chunk_2',['tech_superarticle/pages/detail/detail',]],['tech_superarticle/chunk_3',['tech_superarticle/pages/list/list',]],['tech_superarticle/chunk_4',['tech_superarticle/pages/tousu/tousu',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadingCell'])
Z([3,'adcell'])
Z([[7],[3,'isAdExist']])
Z([3,'ad-area'])
Z([[2,'=='],[[7],[3,'adtype']],[1,1]])
Z([[2,'=='],[[7],[3,'adtype']],[1,2]])
Z([[2,'=='],[[7],[3,'adtype']],[1,3]])
Z([[2,'=='],[[7],[3,'adtype']],[1,4]])
Z([3,'commentCell'])
Z([[2,'?:'],[[7],[3,'author_comment']],[1,true],[1,false]])
Z([3,'toutiao'])
Z([3,'loadMore_line'])
Z([3,'loadMore_loading'])
Z([3,'viewCell'])
Z([[2,'=='],[[7],[3,'ad']],[1,0]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,1]],[1,true],[1,false]])
Z([3,'weui-panel__bd'])
Z([[2,'=='],[[7],[3,'webview']],[1,0]])
Z([[2,'=='],[[7],[3,'webview']],[1,1]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,2]],[1,true],[1,false]])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,3]],[1,true],[1,false]])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'=='],[[7],[3,'ad']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./tech_superarticle/pages/templates/view-cell.wxml'];d_[x[0]]={}
d_[x[0]]["loadingCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadingCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["adcell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':adcell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["commentCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':commentCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["toutiao"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':toutiao'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_line"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_line'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_loading"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_loading'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["viewCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':viewCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,14,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',16,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,18,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',20,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,21,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,22,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(oB,fE)
if(_oz(z,23,e,s,gg)){fE.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',24,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,25,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,26,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(fE,aL)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
}
else if(_oz(z,27,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = [$gwx1, './tech_superarticle/pages/templates/view-cell.wxml'];else __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = $gwx1( './tech_superarticle/pages/templates/view-cell.wxml' );
	$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./tech_superarticle/pages/comment/comment.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/comment/comment.wxml'] = [$gwx1_XC_0, './tech_superarticle/pages/comment/comment.wxml'];else __wxAppCode__['tech_superarticle/pages/comment/comment.wxml'] = $gwx1_XC_0( './tech_superarticle/pages/comment/comment.wxml' );
	;__wxRoute = "tech_superarticle/pages/comment/comment";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/comment/comment.js";define("tech_superarticle/pages/comment/comment.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();Page({data:{title:"",id:null,appname:""},getValue:function(t){this.setData({comment:t.detail.value})},sum:function(){var a=this;a.data.comment?t.util.request({url:"entry/wxapp/comment",cachetime:"0",data:{id:a.data.id,comment:a.data.comment},success:function(a){""!==a.data.data&&a.data.data>0?(wx.showToast({title:"评论成功，获得"+a.data.data+"积分",icon:"none",duration:2e3}),setTimeout((function(){t.util.navigateBack({delta:1})}),2e3)):(wx.showToast({title:"评论成功",icon:"none",duration:2e3}),setTimeout((function(){t.util.navigateBack({delta:1})}),2e3))}}):wx.showModal({title:"提示",content:"请输入评论内容"})},onLoad:function(a){this.setData({title:a.title,id:a.id,appname:a.author});var e=t.globalData.navBarTitle;e?wx.setNavigationBarTitle({title:e}):wx.setNavigationBarTitle({title:"评论"})}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/comment/comment.js'});require("tech_superarticle/pages/comment/comment.js");$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'Marr']])
Z([[7],[3,'index']])
Z([[2,'=='],[[7],[3,'getinfo']],[1,1]])
Z([[7],[3,'close']])
Z([3,'mask-text'])
Z(z[2])
Z([[2,'=='],[[7],[3,'getinfo']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./tech_superarticle/pages/dashang/dashang.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var fE=_v()
_(r,fE)
var cF=function(oH,hG,cI,gg){
var lK=_v()
_(cI,lK)
if(_oz(z,2,oH,hG,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
return cI
}
fE.wxXCkey=2
_2z(z,0,cF,e,s,gg,fE,'item','index','{{index}}')
var oD=_v()
_(r,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',4,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,5,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,6,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(oD,aL)
}
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = [$gwx1_XC_1, './tech_superarticle/pages/dashang/dashang.wxml'];else __wxAppCode__['tech_superarticle/pages/dashang/dashang.wxml'] = $gwx1_XC_1( './tech_superarticle/pages/dashang/dashang.wxml' );
	;__wxRoute = "tech_superarticle/pages/dashang/dashang";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/dashang/dashang.js";define("tech_superarticle/pages/dashang/dashang.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();Page({data:{Marr:[],close:!1,imageSrc:"",imageName:"",money:0,copyright:"",ar_id:null,getinfo:""},loadData:function(t){t.title&&this.setData({imageName:t.title})},updateUserInfo:function(a){var e=this;if(a.target.dataset.other)t.util.getUserInfo((function(a){a.memberInfo?(e.smReward(),e.setData({getinfo:0})):(e.setData({getinfo:1}),t.util.message({title:"获取信息失败！"}))}),a.detail);else{var i=a.target.dataset.id,s=e.data.Marr[i];t.util.getUserInfo((function(a){a.memberInfo?(e.request(s),e.setData({getinfo:0})):(e.setData({getinfo:1}),t.util.message({title:"获取信息失败！"}))}),a.detail)}},onLoad:function(a){if("{}"==JSON.stringify(a))return!1;this.loadData(a);var e=this;t.util.request({url:"entry/wxapp/dashang",cachetime:"0",data:{id:a.id},success:function(a){var i=a.data.data,s=i.appid_title;s?(wx.setNavigationBarTitle({title:s}),t.globalData.navBarTitle=s):wx.setNavigationBarTitle({title:"打赏"}),e.setData({Marr:i.gratuity_money,copyright:i.appid_title,imageSrc:i.gzh_img,ar_id:i.ar_id,getinfo:i.getinfo})}})},wepay:function(t){var a=t.target.id,e=this.data.Marr[a];this.request(e)},otherFn:function(){this.setData({close:!0})},closeFn:function(){this.setData({close:!1})},smReward:function(){var a=this.data.money;a<0?t.util.message({title:"输入金额有误!"}):this.request(a)},request:function(a){t.util.request({url:"entry/wxapp/pay",data:{fee:a,id:this.data.ar_id},cachetime:"0",success:function(a){if(a.data&&a.data.data&&!a.data.errno){var e=a.data.message;wx.requestPayment({timeStamp:a.data.data.timeStamp,nonceStr:a.data.data.nonceStr,package:a.data.data.package,signType:"MD5",paySign:a.data.data.paySign,success:function(a){t.util.request({url:"entry/wxapp/pay_result",cachetime:"0",data:{order:e,code:1},success:function(a){t.util.navigateBack({delta:1})}})},fail:function(a){t.util.request({url:"entry/wxapp/pay_result",cachetime:"0",data:{order:e,code:2},success:function(a){t.util.navigateBack({delta:1})}})}})}},fail:function(t){wx.showModal({title:"系统提示",content:t.data.message?t.data.message:"错误",showCancel:!1,success:function(t){t.confirm}})}})},sumbtn:function(){var t=this.data.ismoney,a=this.data.txmoeny;t?this.request(a):Utils.showModal("请输入正确的金额、谢谢")},inputFn:function(t){var a=t.detail.value;this.setData({money:a})}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/dashang/dashang.js'});require("tech_superarticle/pages/dashang/dashang.js");$gwx1_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_2 || [];
function gz$gwx1_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'ad_t_enabled']],[1,1]])
Z([3,'page'])
Z([[9],[[9],[[9],[[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]],[[8],'isplaying',[[7],[3,'isplaying']]]],[[8],'bfsrc',[[7],[3,'bfsrc']]]],[[8],'video_auto',[[7],[3,'video_auto']]]])
Z([3,'wxParse'])
Z([[7],[3,'isOpenAdmire']])
Z([3,'worthyBox'])
Z([[2,'=='],[[7],[3,'getinfo']],[1,1]])
Z([[2,'=='],[[7],[3,'getinfo']],[1,0]])
Z([[2,'=='],[[7],[3,'ad_d_enabled']],[1,1]])
Z([[7],[3,'isOpenComments']])
Z([[7],[3,'hasComment']])
Z([[7],[3,'commentList']])
Z([[7],[3,'index']])
Z([[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'commentCell'])
Z([[2,'=='],[[7],[3,'isOpenPYQ']],[1,1]])
Z([3,'leftArea'])
Z(z[6])
Z(z[7])
Z([[2,'=='],[[7],[3,'isOpenPYQ']],[1,0]])
Z([3,'leftAreaT'])
Z(z[6])
Z(z[7])
Z([[7],[3,'isPoster']])
Z([[10],[[7],[3,'adInfo']]])
Z([3,'adcell'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_2=true;
var x=['./tech_superarticle/pages/detail/detail.wxml','../../../utils/wxParse.wxml','../templates/view-cell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_2_1()
var oP=e_[x[0]].i
var xQ=_v()
_(r,xQ)
if(_oz(z,0,e,s,gg)){xQ.wxVkey=1
}
_ai(oP,x[1],e_,x[0],1,59)
_ai(oP,x[2],e_,x[0],1,110)
var hU=_n('view')
_rz(z,hU,'class',1,e,s,gg)
var lY=_v()
_(hU,lY)
var aZ=_oz(z,3,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,530)
var oV=_v()
_(hU,oV)
if(_oz(z,4,e,s,gg)){oV.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',5,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,6,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,7,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(oV,b3)
}
var cW=_v()
_(hU,cW)
if(_oz(z,8,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,9,e,s,gg)){oX.wxVkey=1
var o6=_v()
_(oX,o6)
if(_oz(z,10,e,s,gg)){o6.wxVkey=1
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_v()
_(cAB,lCB)
var aDB=_oz(z,14,o0,h9,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,13,o0,h9,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],1,2099)
return cAB
}
f7.wxXCkey=2
_2z(z,11,c8,e,s,gg,f7,'item','index','{{index}}')
}
o6.wxXCkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
_(r,hU)
var oR=_v()
_(r,oR)
if(_oz(z,15,e,s,gg)){oR.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',16,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,17,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,18,e,s,gg)){xIB.wxVkey=1
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(oR,bGB)
}
var fS=_v()
_(r,fS)
if(_oz(z,19,e,s,gg)){fS.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',20,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,21,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,22,e,s,gg)){cLB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
_(fS,oJB)
}
var cT=_v()
_(r,cT)
if(_oz(z,23,e,s,gg)){cT.wxVkey=1
}
_ai(oP,x[2],e_,x[0],1,3838)
var hMB=_v()
_(r,hMB)
var oNB=_oz(z,25,e,s,gg)
var cOB=_gd(x[0],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[0],1,3901)
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
cT.wxXCkey=1
oP.pop()
oP.pop()
oP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/detail/detail.wxml'] = [$gwx1_XC_2, './tech_superarticle/pages/detail/detail.wxml'];else __wxAppCode__['tech_superarticle/pages/detail/detail.wxml'] = $gwx1_XC_2( './tech_superarticle/pages/detail/detail.wxml' );
	;__wxRoute = "tech_superarticle/pages/detail/detail";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/detail/detail.js";define("tech_superarticle/pages/detail/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/wxParse/wxParse.js"),a=getApp();Page({data:{tw_id:null,title:"",fx_img:"",appName:"",appImg:null,tw_content:null,creatTime:"",headImgList:[],readerCount:"",iszan:0,commentList:null,record_count:0,getinfo:null,hasComment:"",isOpenComments:"",isOpenAdmire:"",isOpenPYQ:"",isPoster:!1,posterSrc:"",adInfo:{isAdExist:!0,img:"",key:"",lj:"",adtype:""},ad_d_enabled:"",ad_d_id:"",ad_t_enabled:"",ad_t_id:"",hasMusicPlay:!1,isMusicEnd:!1,fx_img_T:"",isplaying:"",pindex:0,bfsrc:"",video_auto:0,videoContext:null},gonext:function(t){this.data.videoContext.exitFullScreen,this.setData({pindex:++this.data.pindex}),this.data.pindex<=this.data.videoarr.length-1&&this.setData({bfsrc:this.data.videoarr[this.data.pindex]})},playListener:function(t,a){var e=this;t.onPlay((function(){e.setData({hasMusicPlay:!0,isplaying:a})})),t.onPause((function(){e.setData({hasMusicPlay:!1,isplaying:""})})),t.onEnded((function(){e.setData({isMusicEnd:!1,isplaying:"",hasMusicPlay:!1})}))},musicPlay:function(t){var e=this,i=a.globalData.backAudioManager;if(null==i){var n=wx.getBackgroundAudioManager();n.title=t.currentTarget.dataset.title,n.coverImgUrl=t.currentTarget.dataset.poster,n.src=t.currentTarget.dataset.src,(a.globalData.backAudioManager=n).onStop((function(){a.globalData.backAudioManager=null})),e.playListener(n,t.currentTarget.dataset.pindex)}else e.playListener(i,t.currentTarget.dataset.pindex),i.onStop((function(){a.globalData.backAudioManager=null})),e.data.hasMusicPlay?i.pause():(i.title=t.currentTarget.dataset.author,i.src=t.currentTarget.dataset.src,i.coverImgUrl=t.currentTarget.dataset.poster,e.setData({hasMusicPlay:!0}),i.play())},changeAd:function(){this.setData({adInfo:{isAdExist:!1}})},makePhoneCall:function(t){var a=t.currentTarget.dataset.phonenum;wx.makePhoneCall({phoneNumber:a})},hideSlef:function(){this.setData({isPoster:!1})},savePhotos:function(){var t=this;wx.getSetting({success:function(a){a.authSetting["scope.writePhotosAlbum"]?t.savePhoteToAlum():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.savePhoteToAlum()},fail:function(){wx.showToast({title:"授权失败，无法保存图片！",icon:"none",duration:2e3})}})}})},savePhoteToAlum:function(){var t=this;wx.downloadFile({url:t.data.posterSrc,success:function(a){wx.saveImageToPhotosAlbum({filePath:a.tempFilePath,success:function(a){wx.showModal({title:"成功保存图片",content:"已成功为您保存图片到手机相册，请自行前往朋友圈分享",showCancel:!1,confirmText:"知道了",success:function(a){a.confirm&&t.setData({isPoster:!1})}})},fail:function(t){},complete:function(t){}})}})},getPoster:function(){var t=this;a.util.request({url:"entry/wxapp/poster",cachetime:"0",data:{id:t.data.tw_id},success:function(a){t.setData({posterSrc:a.data.data,isPoster:!0})}})},comZan:function(t){a.util.ad_cp(1);var e=this,i=t.currentTarget.dataset.id,n=t.currentTarget.dataset.status,s=t.currentTarget.dataset.index;0==n?a.util.request({url:"entry/wxapp/pinglun_zan",cachetime:"0",data:{id:i,zan:1,ar_id:e.data.tw_id},success:function(t){var a=e.data.commentList;a[s].ping_status=1,a[s].pingzan_num=t.data.data,e.setData({commentList:a})}}):a.util.request({url:"entry/wxapp/pinglun_zan",cachetime:"0",data:{id:i,zan:0,ar_id:e.data.tw_id},success:function(t){var a=e.data.commentList;a[s].ping_status=0,a[s].pingzan_num=t.data.data,e.setData({commentList:a})}})},articleZan:function(){var t=wx.getStorageSync("openId");a.util.ad_cp(1);var e=this;0==e.data.iszan?a.util.request({url:"entry/wxapp/zan",cachetime:"0",data:{id:e.data.tw_id,zan:1,openid:t},success:function(t){e.setData({iszan:1,zanCount:t.data.data})}}):a.util.request({url:"entry/wxapp/zan",cachetime:"0",data:{id:e.data.tw_id,zan:0,openid:t},success:function(t){e.setData({iszan:0,zanCount:t.data.data})}})},goWriteCom:function(t){var a="../comment/comment?title="+this.data.title+"&id="+t.currentTarget.dataset.id+"&author="+this.data.author;wx.navigateTo({url:a})},updateUserInfoW:function(t){var e="../comment/comment?title="+this.data.title+"&id="+this.data.tw_id;a.util.getUserInfo((function(t){t.memberInfo?wx.navigateTo({url:e}):a.util.message({title:"获取信息失败！"})}),t.detail)},goNext:function(){var t="../dashang/dashang?title="+this.data.title+"&headImg="+this.data.appImg+"&id="+this.data.tw_id;wx.navigateTo({url:t})},updateUserInfo:function(t){var e="../dashang/dashang?title="+this.data.title+"&headImg="+this.data.appImg+"&id="+this.data.tw_id;a.util.getUserInfo((function(t){t.memberInfo?wx.navigateTo({url:e}):a.util.message({title:"获取信息失败！"})}),t.detail)},getArticleContent:function(e){var i=e.id,n=this;i?n.setData({tw_id:i}):n.setData({tw_id:e.scene}),a.util.showLoading(),a.util.request({url:"entry/wxapp/detail",cachetime:"0",data:{id:n.data.tw_id},success:function(e){var i=e.data.data;a.globalData.ad_cp=i.ad_cp,a.util.ad_cp(1),n.setData({ad_d_enabled:i.ad.ad_d_enabled,ad_d_id:i.ad.ad_d_id,ad_t_enabled:i.ad.ad_t_enabled,ad_t_id:i.ad.ad_t_id,isOpenPYQ:i.pyq_enabled});var s=i.ad.ad_l_enabled;0==s?n.setData({adInfo:{isAdExist:!1}}):1==s?n.setData({adInfo:{isAdExist:!0,img:i.ad.ad_l_img,key:i.ad.ad_l_appid,lj:i.ad.ad_l_lj,adtype:s}}):2==s?n.setData({adInfo:{isAdExist:!0,img:i.ad.ad_l_img,key:i.ad.ad_l_link,lj:"",adtype:s}}):(3==s||4==s)&&n.setData({adInfo:{isAdExist:!0,img:i.ad.ad_l_img,key:i.ad.ad_l_num,lj:"",adtype:s}});var d=i.title,o=i.article.comment,r=i.article.dashang;1==o?n.setData({isOpenComments:!0}):n.setData({isOpenComments:!1}),1==r?n.setData({isOpenAdmire:!0}):n.setData({isOpenAdmire:!1}),d?(wx.setNavigationBarTitle({title:d}),a.globalData.navBarTitle=d):wx.setNavigationBarTitle({title:"文章详情"});var c=parseInt(i.article.yueduliang)+parseInt(i.article.yuenum),u=parseInt(i.article.dianzanliang)+parseInt(i.article.zannum);0<i.comments.length?n.setData({hasComment:!0}):n.setData({hasComment:!1}),n.setData({appName:i.pb.appname,appImg:i.pb.appimg,tw_content:i.article.content,creatTime:i.article.createtime,author:i.article.author,richText:i.article.content,headImgList:i.dashang_record,readerCount:c,zanCount:u,iszan:i.wen_zan_status,commentList:i.comments,record_count:i.record_count,getinfo:i.getinfo,title:i.article.title,fx_img:i.article.fx_img,video_auto:i.video_auto,bfsrc:i.article.videoarr?i.article.videoarr[0]:"",videoarr:i.article.videoarr?i.article.videoarr:[]}),t.wxParse("article","html",n.data.tw_content,n,10)}}),a.util.request({showLoading:!1,url:"entry/wxapp/share",cachetime:"0",data:{id:n.data.tw_id},success:function(t){n.setData({fx_img_T:t.data.data})}})},browse:function(t){var e=wx.getStorageSync("openId");a.util.request({url:"entry/wxapp/browse",data:{id:t,openid:e},success:function(t){""!==t.data.data&&t.data.data>0&&wx.showToast({title:"浏览文章详情，获得"+t.data.data+"积分",icon:"none",duration:2e3})}})},onReady:function(){this.setData({videoContext:wx.createVideoContext("myVideo")})},onShow:function(){this.data.tw_id},onLoad:function(t){this.browse(t.id),this.getArticleContent(t),a.util.resizeFooter(this)},onShareAppMessage:function(t){var e=wx.getStorageSync("openId");return a.util.request({showLoading:!1,url:"entry/wxapp/shareupdate",cachetime:"0",data:{id:this.data.tw_id,openid:e},success:function(t){""!==t.data.data&&t.data.data>0?wx.showToast({title:"分享成功，获得"+t.data.data+"积分",icon:"none",duration:3e3}):wx.showToast({title:"分享成功",icon:"none",duration:3e3})}}),{title:this.data.title,imageUrl:this.data.fx_img_T,path:"/tech_superarticle/pages/detail/detail?id="+this.data.tw_id}}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/detail/detail.js'});require("tech_superarticle/pages/detail/detail.js");$gwx1_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_3 || [];
function gz$gwx1_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'imgUrls']],[3,'length']],[1,0]])
Z([[7],[3,'imgUrls']])
Z([[7],[3,'index']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,4]])
Z([3,'contentBox'])
Z([[2,'!=='],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]])
Z([3,'listbox'])
Z([[7],[3,'arcticleList']])
Z(z[2])
Z([[10],[[7],[3,'item']]])
Z([3,'viewCell'])
Z([[7],[3,'isLoading']])
Z([3,'loadMore_loading'])
Z([[7],[3,'isNoData']])
Z([3,'loadMore_nodata'])
Z([[10],[[7],[3,'adInfo']]])
Z([3,'adcell'])
Z([[9],[[10],[[7],[3,'tabBar']]],[[8],'isIPhoneX',[[7],[3,'isIPhoneX']]]])
Z([3,'footerWx'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_3=true;
var x=['./tech_superarticle/pages/list/list.wxml','../templates/view-cell.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_3_1()
var aRB=e_[x[0]].i
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
var eTB=_v()
_(tSB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,3,xWB,oVB,gg)){cZB.wxVkey=1
}
var h1B=_v()
_(oXB,h1B)
if(_oz(z,4,xWB,oVB,gg)){h1B.wxVkey=1
}
var o2B=_v()
_(oXB,o2B)
if(_oz(z,5,xWB,oVB,gg)){o2B.wxVkey=1
}
cZB.wxXCkey=1
h1B.wxXCkey=1
o2B.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,1,bUB,e,s,gg,eTB,'item','index','{{index}}')
}
else{tSB.wxVkey=2
}
_ai(aRB,x[1],e_,x[0],1,1182)
var c3B=_n('view')
_rz(z,c3B,'class',6,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,7,e,s,gg)){o4B.wxVkey=1
}
var l5B=_n('view')
_rz(z,l5B,'class',8,e,s,gg)
var e8B=_v()
_(l5B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,12,xAC,o0B,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,11,xAC,o0B,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],1,1738)
return oBC
}
e8B.wxXCkey=2
_2z(z,9,b9B,e,s,gg,e8B,'item','index','{{index}}')
var a6B=_v()
_(l5B,a6B)
if(_oz(z,13,e,s,gg)){a6B.wxVkey=1
var oHC=_v()
_(a6B,oHC)
var lIC=_oz(z,14,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC={}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],1,1837)
}
var t7B=_v()
_(l5B,t7B)
if(_oz(z,15,e,s,gg)){t7B.wxVkey=1
var eLC=_v()
_(t7B,eLC)
var bMC=_oz(z,16,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC={}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],1,1907)
}
a6B.wxXCkey=1
t7B.wxXCkey=1
_(c3B,l5B)
o4B.wxXCkey=1
_(r,c3B)
_ai(aRB,x[1],e_,x[0],1,1977)
var oPC=_v()
_(r,oPC)
var fQC=_oz(z,18,e,s,gg)
var cRC=_gd(x[0],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[0],1,2040)
var oTC=_v()
_(r,oTC)
var cUC=_oz(z,20,e,s,gg)
var oVC=_gd(x[0],cUC,e_,d_)
if(oVC){
var lWC=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oTC.wxXCkey=3
oVC(lWC,lWC,oTC,gg)
gg.f=cur_globalf
}
else _w(cUC,x[0],1,2094)
tSB.wxXCkey=1
aRB.pop()
aRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/list/list.wxml'] = [$gwx1_XC_3, './tech_superarticle/pages/list/list.wxml'];else __wxAppCode__['tech_superarticle/pages/list/list.wxml'] = $gwx1_XC_3( './tech_superarticle/pages/list/list.wxml' );
	;__wxRoute = "tech_superarticle/pages/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/list/list.js";define("tech_superarticle/pages/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp();Page({data:{scrollbg:"white",currentTab:1,isActive:0,categoryList:[],arcticleList:[],c_id:0,pindex:1,isLoading:!1,isNoData:!1,isend:!1,sharemsg:{},adInfo:{isAdExist:!0,img:"",key:"",lj:"",adtype:""},imgUrls:[],indicatorDots:!0,autoplay:!0,interval:3e3,duration:1e3,inputShowed:!1,inputVal:""},changeAd:function(){this.setData({adInfo:{isAdExist:!1}})},makePhoneCall:function(a){var t=a.currentTarget.dataset.phonenum;wx.makePhoneCall({phoneNumber:t})},onReachBottom:function(){a.util.ad_cp(0);var t=this;t.data.isend?t.setData({isLoading:!1,isNoData:!0}):(t.setData({isLoading:!0,isNoData:!1}),a.util.request({url:"entry/wxapp/list",cachetime:"0",data:{c_id:t.data.c_id,pindex:t.data.pindex},success:function(a){t.data.pindex++;var i=a.data.data.art_data;1==i.code?t.setData({isNoData:!1,isLoading:!1,arcticleList:t.data.arcticleList.concat(i.art_infos)}):t.setData({isLoading:!1,isNoData:!0,isend:!0})}}))},changePage:function(t){var i=this;a.util.ad_cp(0),i.setData({isActive:t.target.dataset.identfy,c_id:t.target.dataset.ide,pindex:1,isLoading:!1,isNoData:!1,arcticleList:[],isend:!1}),a.util.request({url:"entry/wxapp/list",cachetime:"0",data:{pindex:i.data.pindex,c_id:i.data.c_id},success:function(a){i.data.pindex++;var t=a.data.data.art_data;1==t.code&&i.setData({arcticleList:t.art_infos}),1==t.isend&&i.setData({isLoading:!1,isNoData:!0})}})},sendrequest:function(){var t=this;a.util.request({url:"entry/wxapp/list",cachetime:"0",data:{pindex:t.data.pindex},success:function(i){t.data.pindex++;var e=i.data.data;a.globalData.ad_cp=e.ad_cp,a.util.ad_cp(0),t.setData({imgUrls:e.qd});var s=e.diy_ad.type;0==s?t.setData({adInfo:{isAdExist:!1}}):1==s?t.setData({adInfo:{isAdExist:!0,img:e.diy_ad.img,key:e.diy_ad.key,lj:e.diy_ad.lj,adtype:s}}):2==s||3==s?t.setData({adInfo:{isAdExist:!0,img:e.diy_ad.img,key:e.diy_ad.key,lj:"",adtype:s}}):4==s&&t.setData({adInfo:{isAdExist:!0,img:e.diy_ad.img,lj:"",adtype:s}}),t.setData({categoryList:e.category,c_id:e.category[0].id,arcticleList:e.art_data.art_infos,scrollbg:"#f2f2f2",sharemsg:e.share}),a.globalData.navBarTitle=e.title,e.title,wx.setNavigationBarTitle({title:"看一看"}),1==e.art_data.code&&t.setData({arcticleList:e.art_data.art_infos}),1==e.art_data.isend&&t.setData({isend:!0,isNoData:!0})}})},onShow:function(a){this.setData({pindex:1,isActive:0}),this.sendrequest()},onLoad:function(a){this.sendrequest()},onShareAppMessage:function(a){return{title:this.data.sharemsg.title,path:"/tech_superarticle/pages/list/list",imageUrl:this.data.sharemsg.imageUrl}},onPullDownRefresh:function(){this.setData({pindex:1,isActive:0}),this.sendrequest()}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/list/list.js'});require("tech_superarticle/pages/list/list.js");$gwx1_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_4 || [];
function gz$gwx1_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_4=true;
var x=['./tech_superarticle/pages/tousu/tousu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/tousu/tousu.wxml'] = [$gwx1_XC_4, './tech_superarticle/pages/tousu/tousu.wxml'];else __wxAppCode__['tech_superarticle/pages/tousu/tousu.wxml'] = $gwx1_XC_4( './tech_superarticle/pages/tousu/tousu.wxml' );
	;__wxRoute = "tech_superarticle/pages/tousu/tousu";__wxRouteBegin = true;__wxAppCurrentFile__="tech_superarticle/pages/tousu/tousu.js";define("tech_superarticle/pages/tousu/tousu.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{title:"",appimg:null,id:null},onLoad:function(t){this.setData({title:t.title,appimg:t.appimg,id:t.id})}});
},{isPage:true,isComponent:true,currentFile:'tech_superarticle/pages/tousu/tousu.js'});require("tech_superarticle/pages/tousu/tousu.js");