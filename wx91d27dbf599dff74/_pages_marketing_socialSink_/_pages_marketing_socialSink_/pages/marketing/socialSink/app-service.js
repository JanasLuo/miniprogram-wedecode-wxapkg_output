var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/components/loading/loading',{"component":true,"usingComponents":{"popup":"../popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/components/popup/popup',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/errorPage/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/flotShareBtn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/luck-reward/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/music-btn/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/navBar/index',{"component":true,"usingComponents":{"nav-bar":"../../../../../../components/nav-bar/nav-bar","popup":"./../../../components/popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/components/vedioComp/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/socialSink/index/index',{"navigationBarTitleText":"","navigationStyle":"custom","onReachBottomDistance":200,"usingComponents":{"subscribe-guider":"/pages/common-components/subscribe-guider/index","loading":"./../components/loading/loading","nav-bar":"./components/navBar/index","error-page":"./components/errorPage/index","music-btn":"./components/music-btn/index","luck-reward":"./components/luck-reward/index","flot-share-btn":"./components/flotShareBtn/index","video-comp":"./components/vedioComp/index","bind-layer":"../../../common-components/bind-layer/bind-layer"},"componentPlaceholder":{"bind-layer":"view","subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addTemplateDependencies("pages/marketing/socialSink/index/index",["common/toast/toast"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71 || [];
__WXML_GLOBAL__.ops_set.$gwx71=z;
__WXML_GLOBAL__.ops_init.$gwx71=true;
var nv_require=function(){var nnm={"p_./pages/marketing/socialSink/utils/common.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']={};
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common'] =f_['./pages/marketing/socialSink/utils/common.wxs'] || nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
f_['./pages/marketing/socialSink/index/components/luck-reward/index.wxml']['common']();

f_['./pages/marketing/socialSink/utils/common.wxs'] = nv_require("p_./pages/marketing/socialSink/utils/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_prizeTofixed2 = (function (nv_price){if (nv_isValidPrice(nv_price))return('' + nv_parseFloat(nv_price).nv_toFixed(2)); else return('0.00')});var nv_isValidPrice = (function (nv_price){return(!nv_isNaN(nv_price) && (nv_price > 0 || nv_price === 0 || nv_price === '0'))});var nv_atLeastZero = (function (nv_num){return(nv_num > 0 ? nv_num:0)});var nv_keyAddWrap = (function (nv_keys){if (!nv_keys)return('');;var nv_lens = nv_keys.nv_length;return(nv_keys.nv_slice(0,nv_lens / 2) + '\n' + nv_keys.nv_slice(nv_lens / 2,nv_lens))});nv_module.nv_exports = ({nv_prizeTofixed2:nv_prizeTofixed2,nv_atLeastZero:nv_atLeastZero,nv_keyAddWrap:nv_keyAddWrap,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx71();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/socialSink/index/index.service.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getBlessReward=exports.sendBlessShare=exports.getMainPage=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s])}return e},r=require("../utils/api");exports.getMainPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,r.requestData)("miniTask_blessMainPage",e)},exports.sendBlessShare=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,r.requestData)("miniTask_sendBless",e({},t,{verifyCode:"a7365"}))},exports.getBlessReward=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return(0,r.requestData)("miniTask_blessReward",e({},t,{verifyCode:"1c297"}))};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/socialSink/index/index.service.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/socialSink/utils/JDReport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.W_jdgwxcx_sjhpd_prizedetailbutclick=exports.W_jdgwxcx_sjhpd_prizedetailExpo=exports.W_jdgwxcx_sjhpd_myprizeclick=exports.W_jdgwxcx_sjhpd_stepsdetailExpo=exports.W_jdgwxcx_sjhpd_seemore=exports.W_jdgwxcx_sjhpd_seemoreExpo=exports.W_jdgwxcx_sjhpd_feedssku=exports.W_jdgwxcx_sjhpd_feedsskuExpo=exports.W_jdgwxcx_sjhpd_prizeexchangeskuclick=exports.W_jdgwxcx_sjhpd_letterblessshare=exports.W_jdgwxcx_sjhpd_usecoupon=exports.W_jdgwxcx_sjhpd_usecouponExpo=exports.W_jdgwxcx_sjhpd_receivecoupon=exports.W_jdgwxcx_sjhpd_onemoreletter=exports.W_jdgwxcx_sjhpd_letterclose=exports.W_jdgwxcx_sjhpd_letterExpo=exports.W_jdgwxcx_sjhpd_lettericon=exports.W_jdgwxcx_sjhpd_lettericonExpo=exports.W_jdgwxcx_sjhpd_useredbag=exports.W_jdgwxcx_sjhpd_useredbagExpo=exports.W_jdgwxcx_sjhpd_redbagunpack=exports.W_jdgwxcx_sjhpd_redbagcoverExpo=exports.ZwReport=exports.RdReport=void 0;var e=Object.assign||function(e){for(var p=1;p<arguments.length;p++){var s=arguments[p];for(var d in s)Object.prototype.hasOwnProperty.call(s,d)&&(e[d]=s[d])}return e},p=require("../../../../api/Ptag/Ptag_utils"),s=require("../../../../api/Ptag/report_manager"),d=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")).default.init(),o="W_jdgwxcx_sjhpd",x=exports.RdReport={exposure:function(p){p.ptag&&console.log("rd埋点曝光----",p),p.ptag&&s.ReportManager.addPtagExposure(p.ptag,e({},p.eparam))},click:function(s){s.ptag&&console.log("rd埋点点击----",s),s.ptag&&p.PtagUtils.addPtag(s.ptag,e({},s.eparam))}},t=exports.ZwReport={exposure:function(p){p.eid&&console.log("子午线曝光埋点----",p),p.eid&&d.exposure(e({pageId:o},p))},click:function(p){p.eid&&console.log("子午线点击埋点----",p),p.eid&&d.click(e({pageId:o},p))},pv:function(p){console.log("子午线pv埋点----",p),d.pv(e({pageId:o},p))}},_={exposure:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.exposure(e),x.exposure(e)},click:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.click(e),x.click(e)},pv:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.pv(e)}};exports.default=_;exports.W_jdgwxcx_sjhpd_redbagcoverExpo=function(p){t.exposure({eid:"W_jdgwxcx_sjhpd_redbagcoverExpo",eparam:e({},p)})},exports.W_jdgwxcx_sjhpd_redbagunpack=function(p){t.click({eid:"W_jdgwxcx_sjhpd_redbagunpack",eparam:e({},p)})},exports.W_jdgwxcx_sjhpd_useredbagExpo=function(){t.exposure({eid:"W_jdgwxcx_sjhpd_useredbagExpo",eparam:{}})},exports.W_jdgwxcx_sjhpd_useredbag=function(){t.click({eid:"W_jdgwxcx_sjhpd_useredbag",eparam:{}})},exports.W_jdgwxcx_sjhpd_lettericonExpo=function(e){t.exposure({eid:"W_jdgwxcx_sjhpd_lettericonExpo",eparam:{source:e}})},exports.W_jdgwxcx_sjhpd_lettericon=function(e){t.click({eid:"W_jdgwxcx_sjhpd_lettericon",eparam:{source:e}})},exports.W_jdgwxcx_sjhpd_letterExpo=function(e){var p=e.content_type,s=e.aids,d=e.sid,o=e.source;t.exposure({eid:"W_jdgwxcx_sjhpd_letterExpo",eparam:{content_type:p,aids:s,sid:d,source:o}})},exports.W_jdgwxcx_sjhpd_letterclose=function(e){var p=e.content_type,s=e.aids,d=e.sid,o=e.source;t.click({eid:"W_jdgwxcx_sjhpd_letterclose",eparam:{content_type:p,aids:s,sid:d,source:o}})},exports.W_jdgwxcx_sjhpd_onemoreletter=function(e){var p=e.content_type,s=e.aids,d=e.sid,o=e.source;t.click({eid:"W_jdgwxcx_sjhpd_onemoreletter",eparam:{content_type:p,aids:s,sid:d,source:o}})},exports.W_jdgwxcx_sjhpd_receivecoupon=function(e){var p=e.aids,s=e.sid,d=e.source;t.click({eid:"W_jdgwxcx_sjhpd_receivecoupon",eparam:{aids:p,sid:s,source:d}})},exports.W_jdgwxcx_sjhpd_usecouponExpo=function(e){var p=e.aids,s=e.sid,d=e.source;t.exposure({eid:"W_jdgwxcx_sjhpd_usecouponExpo",eparam:{aids:p,sid:s,source:d}})},exports.W_jdgwxcx_sjhpd_usecoupon=function(e){var p=e.aids,s=e.sid,d=e.source;t.click({eid:"W_jdgwxcx_sjhpd_usecoupon",eparam:{aids:p,sid:s,source:d}})},exports.W_jdgwxcx_sjhpd_letterblessshare=function(e){t.click({eid:"W_jdgwxcx_sjhpd_letterblessshare",eparam:{gender:e}})},exports.W_jdgwxcx_sjhpd_prizeexchangeskuclick=function(e){var p=e.skuid,s=e.stepnember;t.click({eid:"W_jdgwxcx_sjhpd_prizeexchangeskuclick",eparam:{skuid:p,stepnember:s}})},exports.W_jdgwxcx_sjhpd_feedsskuExpo=function(e){t.exposure({eid:"W_jdgwxcx_sjhpd_feedsskuExpo",eparam:{skuid:e}})},exports.W_jdgwxcx_sjhpd_feedssku=function(e){t.click({eid:"W_jdgwxcx_sjhpd_feedssku",eparam:{skuid:e}})},exports.W_jdgwxcx_sjhpd_seemoreExpo=function(){t.exposure({eid:"W_jdgwxcx_sjhpd_seemoreExpo",eparam:{}})},exports.W_jdgwxcx_sjhpd_seemore=function(){t.click({eid:"W_jdgwxcx_sjhpd_seemore",eparam:{}})},exports.W_jdgwxcx_sjhpd_stepsdetailExpo=function(){t.exposure({eid:"W_jdgwxcx_sjhpd_stepsdetailExpo",eparam:{}})},exports.W_jdgwxcx_sjhpd_myprizeclick=function(){t.click({eid:"W_jdgwxcx_sjhpd_myprizeclick",eparam:{}})},exports.W_jdgwxcx_sjhpd_prizedetailExpo=function(e){var p=e.content_type,s=e.button_state;t.exposure({eid:"W_jdgwxcx_sjhpd_prizedetailExpo",eparam:{content_type:p,button_state:s}})},exports.W_jdgwxcx_sjhpd_prizedetailbutclick=function(e){var p=e.content_type,s=e.button_state;t.click({eid:"W_jdgwxcx_sjhpd_prizedetailbutclick",eparam:{content_type:p,button_state:s}})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/socialSink/utils/JDReport.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/socialSink/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){var d=o+e,i=n.verifyCode||"",s=n.eidReport||!1,p={url:d||o,method:n.method||"GET",data:t({functionId:e,t:Date.now()},n.params,a),color:!0,verifyCode:i,eidReport:s,channel:"http-direct"};return new Promise(function(e,o){(0,r.request)(p).then(function(r){var o=r.body,n=t({},o,{code:parseInt(o.code),subCode:parseInt(o.subCode)});e(n)}).catch(function(e){o({message:e.message})})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.requestData=void 0;var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},r=require("../../../../common/request/request"),o="develop"==(0,function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../common/env")).default)()?"https://beta-api.m.jd.com/":"https://api.m.jd.com/",n=getApp()||{},d=n.systemInfo||{},a={appid:"hot_channel",loginType:"11",clientType:"wxapp",client:"ios"==d.platform?"apple":"android",clientVersion:n.version||"",build:"",osVersion:d.system||"",screen:d.screenWidth+"*"+d.screenHeight||"",networkType:n.networkType||"",d_brand:d.brand||"",d_model:d.model||"",d_name:"",lang:d.language||""};exports.requestData=function(r){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"POST",d=o.verifyCode||"";d&&delete o.verifyCode;var a=o.eidReport||!1;return a&&delete o.eidReport,e(r,{method:n,params:{body:JSON.stringify(t({},o))},verifyCode:d,eidReport:a})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/socialSink/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/socialSink/utils/const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.TEXT=exports.IMG=void 0,exports.timestamp2Time=function(e){var t=new Date(Number(e));return t.getFullYear()+"-"+(t.getMonth()+1)+"-"+t.getDate()+" "+(t.getHours()<10?"0"+t.getHours():t.getHours())+":"+(t.getMinutes()<10?"0"+t.getMinutes():t.getMinutes())+":"+(t.getSeconds()<10?"0"+t.getSeconds():t.getSeconds())},exports.listenScrollTo=function(t,i,g){(0,e.compareVersion)(getApp().systemInfo.SDKVersion,"1.9.3")<0||wx.createIntersectionObserver&&(g.intersectionObserver=wx.createIntersectionObserver(g,{observeAll:!0}),g.intersectionObserver.relativeToViewport().observe(t,function(e){if(e.dataset&&i)return i(e)}))},exports.listenScrollForItems=function(t,i,g,m,s,c){(0,e.compareVersion)(getApp().systemInfo.SDKVersion,"1.9.3")<0||wx.createIntersectionObserver&&(i.intersectionObserver=wx.createIntersectionObserver(i,{observeAll:!0}),i.intersectionObserver.relativeToViewport().observe(t,function(e){if(e.dataset){var t=e.dataset.item,b=void 0===t?{}:t;c&&!s[b[m]]&&(s[b[m]]=1,c(e)),Object.keys(s).length==g&&i.intersectionObserver.disconnect()}}))},exports.exposeElemenet=function(e,t,i){var g=wx.createIntersectionObserver(e);g.relativeToViewport({top:0,bottom:0}).observe(t,function(){i(),g.disconnect()})};var e=require("../../../../common/utils");exports.IMG={REWARD_NO_OPEN:"https://img11.360buyimg.com/img/jfs/t1/117701/10/31270/3667/6374ab12Ef4ed280a/88370189af203b56.png",REWARD_OPENED:"https://img12.360buyimg.com/img/jfs/t1/138155/1/32109/3733/63856e00E63a27159/5f6719056d483419.png",HAND:"https://img20.360buyimg.com/img/jfs/t1/159103/19/32511/4226/6374ab12Ed245231a/a0efab44edc938e6.png",JD_LOGO:"https://img12.360buyimg.com/img/jfs/t1/207322/5/25343/3100/6374ab12E62c9c127/ff3fbd28377e31d3.png",RED_BIGGEST:"https://img12.360buyimg.com/img/jfs/t1/102034/20/33597/5141/63759a42E7cf8846e/ea45315332bc7f59.png",MUSIC:"https://img11.360buyimg.com/img/jfs/t1/51272/28/21730/1713/63759a42E7c2e5b1a/29758bad8887e411.png",DEFAULT_PORTRAIT:"https://img11.360buyimg.com/img/jfs/t1/203345/37/29923/1403/637c6216E1c3b36f4/adfca036a7c6f167.png",CHECK_ICON:"https://img11.360buyimg.com/imagetools/jfs/t1/19546/19/19702/4720/6374b13dEe01c3d7f/edbc025bbd1c592b.png",CLOSE:"https://img12.360buyimg.com/img/jfs/t1/12286/3/19023/821/637b3db6Ea7a9a6d5/beef0cec3a1a570b.png",OUTSIDE_AVATOR:"https://img13.360buyimg.com/img/jfs/t1/74629/20/23828/6860/637b3db6Ef46eae9d/0e7e35e0f8d3a5f5.png",MAN:"https://img10.360buyimg.com/img/jfs/t1/10128/31/20814/670/637b3db8E3dcac995/3b75e5c7536ff242.png",WOMAN:"https://img11.360buyimg.com/img/jfs/t1/153406/11/27821/674/637b3db7Eb3ea8a31/88b924973682c575.png",MESSAGE:"https://img13.360buyimg.com/img/jfs/t1/21144/34/20472/355029/637b3dbcEd5803d83/fb259848f2cfbb31.png",ENVELOPE:"https://img11.360buyimg.com/img/jfs/t1/79367/26/17864/74116/637b3db9E005e6fc1/35c6c731e7c2f874.png",MESSAGE_HEADER:"https://img14.360buyimg.com/img/jfs/t1/181163/35/30874/37550/637c6966E1a870763/d232486eb9748c53.png",PIGEON:"https://img13.360buyimg.com/img/jfs/t1/211931/27/23433/6971/637c9584E1c3d4ee3/e7421c07a05d51d1.png",MESSAGE_BODY:"https://img12.360buyimg.com/img/jfs/t1/135322/29/32169/17325/637c6e55Ed794d65d/5106177b76a819fd.png",PRIZE_TOP_IMG:"https://img13.360buyimg.com/img/jfs/t1/223926/39/17972/14576/638d8eabEb15593d9/3ab51f5600b83ee1.png",CROWN:"https://img11.360buyimg.com/img/jfs/t1/11041/4/20516/1228/638db80cEbbed7e4c/d4caa8227e1fe71e.png",FOOT:"https://img10.360buyimg.com/img/jfs/t1/169795/35/32844/404/638db80cE3abb16aa/88c0e3ebe2c5308e.png",SELECTED:"https://img12.360buyimg.com/img/jfs/t1/157172/13/33518/409/638ee614E723c1c6f/26822ed0a11ec3ed.png",NO_SELECT:"https://img14.360buyimg.com/img/jfs/t1/41465/22/22062/333/638ee614Ee343f968/bff9bea6cc2f5845.png",REWARD_FAILED:"https://img13.360buyimg.com/img/jfs/t1/122450/20/32181/5590/638ee614E9cc6cf08/f457e467e2713869.png",DOG_1:"https://img14.360buyimg.com/img/jfs/t1/75310/38/22122/33983/63184e40E8804c84a/289bafaf2d445119.png",DOG_2:"https://img20.360buyimg.com/img/jfs/t1/21751/35/18006/43789/63184e40Eea9e6ecf/8d3e280b2cf7bca7.png",DOG_3:"https://img14.360buyimg.com/img/jfs/t1/102463/25/30053/37474/63184e40Efaff10d0/8751d430fa7c7b9b.png",PRIZE_RECEIVED:"https://img14.360buyimg.com/img/jfs/t1/70417/13/23634/4797/63b5494aF3db89b40/3e6901643e559e4e.png",COUPON:"https://img13.360buyimg.com/img/jfs/t1/77653/33/23779/8838/63841b14E51669f86/72bbbe7dfd2fff4d.png"},exports.TEXT={};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/socialSink/utils/const.js'});$gwx71_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_0 || [];
function gz$gwx71_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[1,0]])
Z([[7],[3,'show']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_0=true;
var x=['./pages/marketing/socialSink/components/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_0_1()
var oB=_mz(z,'popup',['contentStyle',0,'noClose',1,'show',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/components/loading/loading.wxml'] = [$gwx71_XC_0, './pages/marketing/socialSink/components/loading/loading.wxml'];else __wxAppCode__['pages/marketing/socialSink/components/loading/loading.wxml'] = $gwx71_XC_0( './pages/marketing/socialSink/components/loading/loading.wxml' );
	;__wxRoute = "pages/marketing/socialSink/components/loading/loading";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/components/loading/loading.js";define("pages/marketing/socialSink/components/loading/loading.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../../bases/component").JDComponent)({properties:{show:{type:Boolean,value:!1},contentStyle:{type:String,value:""}},behaviors:[],data:{},observers:{},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/components/loading/loading.js'});require("pages/marketing/socialSink/components/loading/loading.js");$gwx71_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_1 || [];
function gz$gwx71_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup_wrap'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'currentShow']])
Z([[7],[3,'currentInited']])
Z([a,[3,'popup_content '],[[2,'+'],[[2,'+'],[[7],[3,'transition']],[1,' ']],[[7],[3,'type']]]])
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[[7],[3,'noClose']]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_1=true;
var x=['./pages/marketing/socialSink/components/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_1_1()
var fE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oJ=_n('slot')
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,6,e,s,gg)){cI.wxVkey=1
}
cI.wxXCkey=1
_(hG,oH)
}
cF.wxXCkey=1
hG.wxXCkey=1
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/components/popup/popup.wxml'] = [$gwx71_XC_1, './pages/marketing/socialSink/components/popup/popup.wxml'];else __wxAppCode__['pages/marketing/socialSink/components/popup/popup.wxml'] = $gwx71_XC_1( './pages/marketing/socialSink/components/popup/popup.wxml' );
	;__wxRoute = "pages/marketing/socialSink/components/popup/popup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/components/popup/popup.js";define("pages/marketing/socialSink/components/popup/popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("./../../../../../common/wqvue/indexv1.2").WqComponent)({props:{show:{type:Boolean,default:!1},noClose:{type:Boolean,default:!1},isCustomCloseHandle:{type:Boolean,default:!1},positionType:{type:String,default:"center"},type:{type:String,default:""},title:{type:String,default:""},customStyle:{type:String,default:""},contentStyle:{type:String,default:""}},data:{currentInited:!1,currentShow:!1,currentHide:!1,now:Date.now()},computed:{transition:function(){var t=this.positionType;return this.currentShow&&(t+=" show"),this.currentHide&&(t+=" hide"),t},contentPosType:function(){return"bottom"===this.positionType?"bottom":""}},watch:{show:{handler:function(t){t?this.showPopup():this.hidePopup()},immediate:!1}},methods:{banScroll:function(){},showPopup:function(){var t=this;this._isShow=!0,this.currentInited=!0,this.$nextTick(function(){t._isShow&&(t.currentShow=!0,t.currentHide=!1)})},hidePopup:function(){var t=this;this._isShow=!1,this.currentHide=!0,this.currentShow=!1,this.$nextTick(function(){t.$setTimeout(function(){t._isShow||(t.currentHide=!1,t.currentInited=!1)},100)})},onClose:function(t){this.$emit("close"),this.isCustomCloseHandle||this.hidePopup()},setBodyScroll:function(){},setBodyFixed:function(){}}},"popup");
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/components/popup/popup.js'});require("pages/marketing/socialSink/components/popup/popup.js");$gwx71_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_2 || [];
function gz$gwx71_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_2=true;
var x=['./pages/marketing/socialSink/index/components/errorPage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/errorPage/index.wxml'] = [$gwx71_XC_2, './pages/marketing/socialSink/index/components/errorPage/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/errorPage/index.wxml'] = $gwx71_XC_2( './pages/marketing/socialSink/index/components/errorPage/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/errorPage/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/errorPage/index.js";define("pages/marketing/socialSink/index/components/errorPage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),t=require("../../../../../../common/navigator"),o=require("../../../../../../config-api");new e.JDComponent({data:{isReuestqError:{icon:"https://img12.360buyimg.com/imagetools/jfs/t1/44707/11/20663/15636/62eb738eE96503494/2b0e3519cf723c43.png",title:"活动太火爆了，稍后试试吧～",btnText:"去首页逛逛"}},methods:{onClickBtn:function(){(0,t.goto)((0,o.getHomePage)())}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/errorPage/index.js'});require("pages/marketing/socialSink/index/components/errorPage/index.js");$gwx71_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_3 || [];
function gz$gwx71_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'pageData']],[3,'ruleCopy']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_3=true;
var x=['./pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_3_1()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'] = [$gwx71_XC_3, './pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/flotShareBtn/index.wxml'] = $gwx71_XC_3( './pages/marketing/socialSink/index/components/flotShareBtn/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/flotShareBtn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/flotShareBtn/index.js";define("pages/marketing/socialSink/index/components/flotShareBtn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),t=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/JDReport")),p=require("./../../../utils/const");new e.JDComponent({properties:{query:{type:Object,value:{}},pageData:{type:Object,value:{}}},data:{tplIcon:p.IMG.CHECK_ICON},lifetimes:{ready:function(){t.default.exposure({eid:"W_jdgwxcx_sjhpd_changetemplateExpo",eparam:{groupId:this.properties.query.groupId||""}}),t.default.exposure({eid:"W_jdgwxcx_sjhpd_blessshareExpo",eparam:{templateId:this.properties.pageData.templateId||"",groupId:this.properties.query.groupId||"",canSendRedEnvelope:this.properties.pageData.canSendRedEnvelope||!1,source:this.properties.query.source||""}})}},methods:{clickChangeTemplate:function(){this.triggerEvent("changeTpl",{}),t.default.click({eid:"W_jdgwxcx_sjhpd_changetemplate",eparam:{groupId:this.properties.query.groupId||""}})},onShareInfo:function(){t.default.click({eid:"W_jdgwxcx_sjhpd_blessshare",eparam:{templateId:this.properties.pageData.templateId||"",groupId:this.properties.query.groupId||"",canSendRedEnvelope:this.properties.pageData.canSendRedEnvelope,source:this.properties.query.source||""}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/flotShareBtn/index.js'});require("pages/marketing/socialSink/index/components/flotShareBtn/index.js");$gwx71_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_4 || [];
function gz$gwx71_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reward gen-flex'])
Z([3,'luck-red gen-flex gen-bkg'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[7],[3,'isOpened']],[[6],[[7],[3,'IMG']],[3,'REWARD_OPENED']],[[6],[[7],[3,'IMG']],[3,'REWARD_NO_OPEN']]],[3,')']])
Z([[2,'=='],[[7],[3,'isOpened']],[1,false]])
Z([[7],[3,'isShowHand']])
Z([[2,'>'],[[7],[3,'currentAmount']],[1,0]])
Z([[7],[3,'isMaxHb']])
Z([[7],[3,'isShowRewardList']])
Z([[7],[3,'memberList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'koi']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_4=true;
var x=['./pages/marketing/socialSink/index/components/luck-reward/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_4_1()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var xQ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,3,e,s,gg)){oR.wxVkey=1
var fS=_v()
_(oR,fS)
if(_oz(z,4,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
}
else if(_oz(z,5,e,s,gg)){oR.wxVkey=2
var cT=_v()
_(oR,cT)
if(_oz(z,6,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
else{oR.wxVkey=3
}
oR.wxXCkey=1
_(bO,xQ)
var oP=_v()
_(bO,oP)
if(_oz(z,7,e,s,gg)){oP.wxVkey=1
var hU=_v()
_(oP,hU)
var oV=function(oX,cW,lY,gg){
var t1=_v()
_(lY,t1)
if(_oz(z,10,oX,cW,gg)){t1.wxVkey=1
}
t1.wxXCkey=1
return lY
}
hU.wxXCkey=2
_2z(z,8,oV,e,s,gg,hU,'item','index','index')
}
oP.wxXCkey=1
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = [$gwx71_XC_4, './pages/marketing/socialSink/index/components/luck-reward/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/luck-reward/index.wxml'] = $gwx71_XC_4( './pages/marketing/socialSink/index/components/luck-reward/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/luck-reward/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/luck-reward/index.js";define("pages/marketing/socialSink/index/components/luck-reward/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var s in a)Object.prototype.hasOwnProperty.call(a,s)&&(e[s]=a[s])}return e},t=require("../../../../../../bases/component"),a=require("../../../utils/const"),s=require("../../../../../../common/utils"),o=require("../../../../../../common/navigator"),i=require("../../../utils/JDReport"),n=require("../../index.service");new t.JDComponent({externalClasses:["reward-position"],properties:{blessRewardInfo:{type:Object,value:{}}},observers:{blessRewardInfo:function(e){console.log("blessRewardInfo",e);var t=e.prizeAmount,a=void 0===t?0:t,s=e.status,o=void 0===s?1:s,i=e.koi,n=void 0!==i&&i,d=e.openFlag,u=e.memberList;if(u instanceof Array&&u.length&&1==d&&this.setData({isShowRewardList:!0,memberList:this.handleMemberListTime(u)}),d||0==d&&1!=o){var c=2==d?[r[109]]:["","",r[1011],r[1012]][o];this.setData({isOpened:!0,NOREWARD_TEXT:c,currentAmount:a||0,isMaxHb:n})}void 0==e.maxNum&&null==e.maxNum||this.setData({hasMaxNum:!0})}},behaviors:[],data:{isShowHand:!0,isShowRewardList:!1,isOpened:!1,currentAmount:0,isMaxHb:!1,memberList:[],hasMaxNum:!1,NOREWARD_TEXT:"哎呀，红包溜走啦～",requestFlag:!0,EXPOSE_OBJ:{},IMG:a.IMG},lifetimes:{created:function(){},attached:function(){},ready:function(){var e=this;this.clickBtn=(0,s.throttle)(this.clickBtn,1e3),this.openRule=(0,s.throttle)(this.openRule,1e3),this.goToUse=(0,s.throttle)(this.goToUse,1e3);var t=this.data,o=t.isOpened,n=t.blessRewardInfo,r=void 0===n?{}:n;!o&&(0,a.listenScrollTo)(".luck-red",function(t){e.data.EXPOSE_OBJ.noOpen||((0,i.W_jdgwxcx_sjhpd_redbagcoverExpo)({pos:r.maxNum}),e.data.EXPOSE_OBJ.noOpen=1)},this),(0,a.listenScrollTo)(".use-btn",function(t){e.data.EXPOSE_OBJ.touse||((0,i.W_jdgwxcx_sjhpd_useredbagExpo)(),e.data.EXPOSE_OBJ.touse=1)},this)},moved:function(){},detached:function(){}},pageLifetimes:{},methods:{openRule:function(){console.log("open rule");var e=this.data.blessRewardInfo.ruleUrl;(0,o.goto)(e)},clickBtn:function(){var e=this,t=this.data.blessRewardInfo,a=void 0===t?{}:t;this.data.requestFlag&&(this.data.requestFlag=!1,(0,i.W_jdgwxcx_sjhpd_redbagunpack)({pos:a.maxNum}),this.getRewardData().then(function(t){!e.data.EXPOSE_OBJ.touse&&t&&((0,i.W_jdgwxcx_sjhpd_useredbagExpo)(),e.data.EXPOSE_OBJ.touse=1)}).finally(function(){e.data.requestFlag=!0}))},goToUse:function(){console.log("使用红包吧！"),(0,i.W_jdgwxcx_sjhpd_useredbag)();var e=this.data.blessRewardInfo.toUrl;(0,o.goto)(e)},handleMemberListTime:function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map(function(t){return e({},t,{createTime:(0,a.timestamp2Time)(t.createTime)})})},getRewardData:function(){var e=this,t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];return(0,n.getBlessReward)({groupId:this.data.blessRewardInfo.groupId}).then(function(a){var s=a||{},o=s.code,i=s.data,n=s.subCode;if(0==o&&0==n){var d=i||{},u=d.prizeAmount,c=void 0===u?0:u,l=d.memberList,h=void 0===l?[]:l,m=d.koi,p=void 0!==m&&m;return e.setData({memberList:e.handleMemberListTime(h),currentAmount:c,isShowRewardList:!!h.length&&c>0,isOpened:!0,isMaxHb:p}),!0}if(102==n&&t)getApp().event.emit("marketing:socialSink:showLoginLayer",function(){e.getRewardData(!1).catch(function(){})});else{e.setData({isShowRewardList:!1,NOREWARD_TEXT:r[n]||"活动太火爆，稍后再试试~",isOpened:!0,currentAmount:0})}}).catch(function(t){console.log("err",t),e.setData({isShowRewardList:!1,NOREWARD_TEXT:r[-1],isOpened:!0,currentAmount:0})})}}});var r={"-1":"哎呀，信号不太好",102:"登录失败了，请稍后再试试吧~",104:"红包飞走啦，下次再来吧",109:"哎呀，没有抽中拼手气红包",1001:"活动太火爆，红包发完啦",1002:"红包飞走啦，下次再来",1007:"今天不能再领更多红包咯",1008:"很抱歉，没抢到",1009:"哎呀，领取失败",1011:"红包抢光啦，下次早点来哦",1012:"红包失效啦，下次早点来哦",1013:"抱歉，您已经领取过红包啦，下次再来吧",1015:"该手机绑定的其他账号已经参与，不可重复参与"};
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/luck-reward/index.js'});require("pages/marketing/socialSink/index/components/luck-reward/index.js");$gwx71_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_5 || [];
function gz$gwx71_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_5=true;
var x=['./pages/marketing/socialSink/index/components/music-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_5_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = [$gwx71_XC_5, './pages/marketing/socialSink/index/components/music-btn/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/music-btn/index.wxml'] = $gwx71_XC_5( './pages/marketing/socialSink/index/components/music-btn/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/music-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/music-btn/index.js";define("pages/marketing/socialSink/index/components/music-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=require("../../../utils/const");new t.JDComponent({externalClasses:["music-position"],properties:{musicUrl:{type:String,value:""}},behaviors:[],data:{innerAudioContext:void 0,isPlay:!0,isShow:!1,IMG:e.IMG},lifetimes:{created:function(){},attached:function(){},ready:function(){console.log("music__ready");var t=this.data.musicUrl;if(/(m4a)|(mav)|(mp3)|(aac)$/.test(t)){var e=wx.createInnerAudioContext({useWebAudioImplement:!1});e.src=t,e.loop=!0,e.play(),this.setData({innerAudioContext:e,isShow:!0})}else this.setData({isShow:!1})},moved:function(){},detached:function(){this.setData({isPlay:!1}),this.data.innerAudioContext&&this.data.innerAudioContext.stop()}},pageLifetimes:{show:function(){console.log("page_show"),this.setData({isPlay:!0}),this.data.innerAudioContext&&this.data.innerAudioContext.play()},hide:function(){console.log("page_hide"),this.setData({isPlay:!1}),this.data.innerAudioContext&&this.data.innerAudioContext.pause()}},methods:{playMusic:function(){var t=this.data,e=t.isPlay,i=t.innerAudioContext;console.log("isPlay",e),e?i.pause():i.play(),this.setData({isPlay:!e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/music-btn/index.js'});require("pages/marketing/socialSink/index/components/music-btn/index.js");$gwx71_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_6 || [];
function gz$gwx71_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'customNavbarData']])
Z([1,true])
Z([[7],[3,'backPopVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_6=true;
var x=['./pages/marketing/socialSink/index/components/navBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_6_1()
var x5=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,x5)
var o6=_mz(z,'popup',['noClose',4,'show',1],[],e,s,gg)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = [$gwx71_XC_6, './pages/marketing/socialSink/index/components/navBar/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = $gwx71_XC_6( './pages/marketing/socialSink/index/components/navBar/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/navBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/navBar/index.js";define("pages/marketing/socialSink/index/components/navBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),a=require("../../../../../../common/navigator"),t=require("../../../../../../config-api"),o=function(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}(require("../../../../../../common/localStorage")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/JDReport"));new e.JDComponent({properties:{query:{type:Object,value:{}},retainPopUpInfo:{type:Object,value:{}}},data:{customNavbarData:{capsuleType:"return",backgroundValue:"rgba(255, 255, 255, 0)",isCustom:!0,isCustomNavBack:!0,isCustomGoHome:!0},backPopVisible:!1,gotoExchangePopVisible:!1,backPopBgImage:"https://img14.360buyimg.com/imagetools/jfs/t1/95284/25/32789/380852/639055dcE7329f0c7/614e2788e15ffadd.png"},observers:{},methods:{setNavInfo:function(e){var a=e.detail,t=a.statusBarHeight,o=a.capsuleMarginTop;this.setData({statusBarHeight:t,capsuleMarginTop:o})},onNavBack:function(){this.setData({popType:"back"}),this.showBackModal()},onGoHome:function(){this.setData({popType:"home"}),this.showBackModal()},showBackModal:function(){var e=this,a=this.properties.retainPopUpInfo;if(a){var t=a.count,s=void 0===t?0:t;o.get("socialSink_backPop_count","0").then(function(a){var t=Number(a||0);if(t<s){e.setData({backPopVisible:!0}),i.default.exposure({eid:"W_jdgwxcx_sjhpd_staywindowExpo",eparam:{}});var n=new Date((new Date).setHours(0,0,0,0)+864e5-1);o.set("socialSink_backPop_count",t+1,{expire:n})}else e.goBack()}).catch(function(a){e.goBack()})}else this.goBack()},onClosePopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowclose",eparam:{}}),this.setData({backPopVisible:!1}),this.goBack()},onCanclePopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowleave",eparam:{}}),this.setData({backPopVisible:!1}),this.goBack()},onOkPopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowstay",eparam:{}}),this.setData({backPopVisible:!1})},goBack:function(){var e=this.data,o=e.popType;"dandanfan"===e.query.source?(0,a.goto)((0,t.getHomePage)()):"back"===o?wx.navigateBack():(0,a.goto)((0,t.getHomePage)())}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/navBar/index.js'});require("pages/marketing/socialSink/index/components/navBar/index.js");$gwx71_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_7 || [];
function gz$gwx71_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'pageData']],[3,'videoUrl']])
Z([[7],[3,'isObjectState']])
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_7=true;
var x=['./pages/marketing/socialSink/index/components/vedioComp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_7_1()
var c8=_v()
_(r,c8)
if(_oz(z,0,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,1,e,s,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
if(_oz(z,2,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
h9.wxXCkey=1
}
c8.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = [$gwx71_XC_7, './pages/marketing/socialSink/index/components/vedioComp/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/vedioComp/index.wxml'] = $gwx71_XC_7( './pages/marketing/socialSink/index/components/vedioComp/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/vedioComp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/vedioComp/index.js";define("pages/marketing/socialSink/index/components/vedioComp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&(e[s]=t[s]);return e.default=t,e}(require("../../../../../../common/localStorage"));new t.JDComponent({properties:{isObjectState:{type:Boolean,value:!1},pageData:{type:Object,value:{}}},data:{lastVedioHeight:3e3,progressBottom:100,screenWidth:0,screenHeight:0},created:function(){getApp().event.on("set_sacialSink_vedio_progress",this.dealProgress.bind(this));var t=wx.getSystemInfoSync();this.setData({screenWidth:t.screenWidth,screenHeight:t.screenHeight}),console.log("这里啊",t.screenWidth,t.screenHeight)},detached:function(){getApp().event.off("set_sacialSink_vedio_progress",this.dealProgress.bind(this)),this.timer&&this.$clearTimeout(this.timer)},methods:{dealProgress:function(t){if(!(!this.data.isObjectState||this.data.lastVedioHeight<=0||this.data.screenWidth<=0||this.data.screenHeight<=0)){var e=100-t/(this.data.lastVedioHeight-this.data.screenHeight)*100;e<=0&&(e=0),e<this.data.progressBottom&&this.setData({progressBottom:e})}},loadedmetadata:function(t){var e=t.detail,s=e.width,a=e.height*this.data.screenWidth/s;this.setData({lastVedioHeight:a}),this.setStorage()},setStorage:function(){var t=this;if(this.data.isObjectState){var s=((this.data.pageData||{}).blessRewardInfo||{}).groupId,a="socialSink_vedeo_toast_"+(void 0===s?"":s);e.get(a,"").then(function(s){if(!s){var i=new Date((new Date).setHours(0,0,0,0)+864e5-1);e.set(a,"1",{expire:i}),t.setData({showToast:!0}),t.timer=t.$setTimeout(function(){t.setData({showToast:!1})},3e3)}})}}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/vedioComp/index.js'});require("pages/marketing/socialSink/index/components/vedioComp/index.js");$gwx71_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_8 || [];
function gz$gwx71_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'query']])
Z([[6],[[7],[3,'blessData']],[3,'retainPopUpInfo']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'requestError']]]])
Z([3,'page-bless-wrapper'])
Z([a,[3,'background-color:'],[[2,'||'],[[6],[[7],[3,'blessData']],[3,'colorValue']],[1,'#000']],[3,';']])
Z([[7],[3,'isObjectState']])
Z([[7],[3,'blessData']])
Z([3,'onChangeTpl'])
Z(z[7])
Z(z[1])
Z([3,'music-position'])
Z([[6],[[7],[3,'blessData']],[3,'musicUrl']])
Z([[6],[[7],[3,'blessData']],[3,'blessRewardInfo']])
Z(z[13])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'requestError']]])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([3,'bind-layer'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_8=true;
var x=['./pages/marketing/socialSink/index/index.wxml','../../../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_8_1()
var oBB=e_[x[0]].i
var tEB=_n('loading')
_rz(z,tEB,'show',0,e,s,gg)
_(r,tEB)
var eFB=_mz(z,'nav-bar',['query',1,'retainPopUpInfo',1],[],e,s,gg)
_(r,eFB)
var lCB=_v()
_(r,lCB)
if(_oz(z,3,e,s,gg)){lCB.wxVkey=1
var bGB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var xIB=_mz(z,'video-comp',['isObjectState',6,'pageData',1],[],e,s,gg)
_(bGB,xIB)
var oJB=_mz(z,'flot-share-btn',['bind:changeTpl',8,'pageData',1,'query',2],[],e,s,gg)
_(bGB,oJB)
var fKB=_mz(z,'music-btn',['class',11,'musicUrl',1],[],e,s,gg)
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,13,e,s,gg)){oHB.wxVkey=1
var cLB=_n('luck-reward')
_rz(z,cLB,'blessRewardInfo',14,e,s,gg)
_(oHB,cLB)
}
oHB.wxXCkey=1
oHB.wxXCkey=3
_(lCB,bGB)
}
var aDB=_v()
_(r,aDB)
if(_oz(z,15,e,s,gg)){aDB.wxVkey=1
var hMB=_n('error-page')
_(aDB,hMB)
}
_ai(oBB,x[1],e_,x[0],14,2)
var oNB=_v()
_(r,oNB)
var cOB=_oz(z,17,e,s,gg)
var oPB=_gd(x[0],cOB,e_,d_)
if(oPB){
var lQB=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
oNB.wxXCkey=3
oPB(lQB,lQB,oNB,gg)
gg.f=cur_globalf
}
else _w(cOB,x[0],15,14)
var aRB=_n('bind-layer')
_rz(z,aRB,'id',18,e,s,gg)
_(r,aRB)
lCB.wxXCkey=1
lCB.wxXCkey=3
aDB.wxXCkey=1
aDB.wxXCkey=3
oBB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = [$gwx71_XC_8, './pages/marketing/socialSink/index/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/index.wxml'] = $gwx71_XC_8( './pages/marketing/socialSink/index/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/index.js";define("pages/marketing/socialSink/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},o=require("../../../../bases/page"),a=require("../../../../common/login/login"),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../utils/JDReport")),n=require("./index.service"),s=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=Object.keys(e).map(function(o){var a=e[o];return"object"===(void 0===a?"undefined":t(a))?"":a?o+"="+a:""}).filter(Boolean).join("&");return encodeURIComponent(o)},r={data:{query:{source:"",index:"",templateId:"",groupId:""},blessData:{},requestError:!1,loading:!0,isObjectState:!1,viewtimer:null},onLoad:function(){var t=this,o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.warn("路径参数打印: ",o);var i=o||{},n=i.source,r=i.templateId,c=i.groupId,l=i.index;if("share"!==n){this.setData({loading:!0,viewtimer:Date.now()}),this.ckeckCount=0;var d=function(){t.initData(e({},o))};(0,a.login)({mode:"silent"}).then(function(e){d()}).catch(function(e){d()})}else{var u="/pages/marketing/entry_task/channel?source=socialSinkShare&jumpParams="+s({source:"SZFshare2",templateId:r,groupId:c,index:l});wx.redirectTo({url:u,success:function(){},fail:function(){}})}},onShow:function(){this.setData({viewtimer:Date.now()});var e=this.data,t=e.isShareGotoWx,o=e.isSharegotoWxHb,a=e.isSharegotoWxNoHb,i=e.isErrorSharegotoWxNoHb,n=e.isNeedLogin;t&&this.setData({isShareGotoWx:!1}),o&&(this.setData({isSharegotoWxHb:!1}),wx.showToast({title:"分享成功 你也可以领红包哦~",icon:"none"})),a&&(this.setData({isSharegotoWxNoHb:!1}),wx.showToast({title:"分享成功",icon:"none"})),i&&(this.setData({isErrorSharegotoWxNoHb:!1}),wx.showToast({title:"当前红包分完啦，直接给好友送祝福咯",icon:"none"})),n&&this.setData({isNeedLogin:!1})},onReady:function(){var e=this;this.setData({viewtimer:Date.now()}),getApp().event.on("marketing:socialSink:showLoginLayer",function(t){e.showLoginLayer(t)})},onHide:function(){i.default.exposure({eid:"W_jdgwxcx_sjhpd_viewtimeExpo",eparam:{page_expotime:Date.now()-this.data.viewtimer,source:this.data.query.source||""}})},onUnload:function(){i.default.exposure({eid:"W_jdgwxcx_sjhpd_viewtimeExpo",eparam:{page_expotime:Date.now()-this.data.viewtimer,source:this.data.query.source||""}}),getApp().event.off("marketing:socialSink:showLoginLayer")},onPageScroll:function(e){e.scrollTop>=0&&this.data.isObjectState&&getApp().event.emit("set_sacialSink_vedio_progress",e.scrollTop)},onShareAppMessage:function(e){var t=this,o=e.from,a=void 0===o?"":o,r=this.data.blessData,c=r.templateId,l=void 0===c?"":c,d=r.noHbShareImage,u=r.noHbShareCopy,h=r.blessRewardInfo,g=void 0===h?{}:h,p=r.canSendRedEnvelope,m=void 0!==p&&p,f=g.groupId,v=void 0===f?"":f,S=g.shareText,x=void 0===S?"":S,w=g.shareImage,b=void 0===w?"":w,D="/pages/marketing/entry_task/channel?source=socialSinkShare",y={title:u,imageUrl:d,path:D+"&jumpParams="+s({templateId:l,source:"SZFshare2"})};return"menu"===a&&(i.default.click({eid:"W_jdgwxcx_sjhpd_topshare",eparam:{groupId:v||"",templateId:l||"",source:this.data.query.source||""}}),v)?(this.setData({isSharegotoWxNoHb:!0}),{title:x||y.title,imageUrl:b||y.imageUrl,path:D+"&jumpParams="+s({groupId:v,templateId:l,source:"SZFshare2"})}):(this.setData({isShareGotoWx:!0}),m?new Promise(function(e,o){(0,n.sendBlessShare)({templateId:l}).then(function(o){var a=o.code,i=o.subCode,n=(o.message,o.data);if(0===a&&0===i&&n.groupId){t.setData({isSharegotoWxHb:!0});var r=n.groupId,c={title:n.shareText,imageUrl:n.shareImage,path:D+"&jumpParams="+s({groupId:r,source:"SZFshare2"})};e(c)}else t.setData({isErrorSharegotoWxNoHb:!0}),e(y)}).catch(function(o){t.setData({isErrorSharegotoWxNoHb:!0}),e(y)})}):(this.setData({isSharegotoWxNoHb:!0}),y))},initData:function(e){this.setData({query:e}),i.default.pv({pparam:{source:e.source||""}}),this.getBlessData(e)},getBlessData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("-------------get: ",t);var o=t.groupId,a=t.templateId,s=t.index,r={};o?r.groupId=o:a?r.templateId=a:r.index=s,this.setData({requestError:!1,loading:!0}),(0,n.getMainPage)(r).then(function(t){var o=t.code,a=t.subCode,n=t.data;if(0===o&&0===a){e.setData({blessData:n,loading:!1});var s=n.blessRewardInfo,r=void 0===s?{}:s;0===r.openFlag&&1===r.status&&(e.setData({isObjectState:!0}),i.default.exposure({eid:"W_jdgwxcx_sjhpd_redbagprogressExpo",eparam:{}}))}else e.setData({requestError:!0,loading:!1})}).catch(function(t){e.setData({requestError:!0,loading:!1})})},onChangeTpl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.setData({isObjectState:!1});var o=t.detail,a=(void 0===o?{}:o).templateId,i=void 0===a?"":a,n=this.data,s=n.query,r=void 0===s?{}:s,c=n.blessData,l=(void 0===c?{}:c).index;this.getBlessData({templateId:i,index:l}),this.setData({query:e({},r,{templateId:i,groupId:""})})},showLoginLayer:function(e){this.selectComponent("#bind-layer").showLayer({isShowLayer:!0,channel:"wx_socialsink",sceneid:60482,returnUrl:"pages/marketing/socialSink/index/index",onBindSuccess:function(){console.log("onBindSuccess"),e&&e()},onBindFail:function(){console.log("onBindFail")},onCloseLayer:function(){console.log("onCloseLayer")},onSwitchSuccess:function(){console.log("onSwitchSuccess")},onSwitchLater:function(){console.log("onSwitchLater")},onSwitchFail:function(){console.log("onSwitchFail")}})}};new o.JDPage(r);
},{isPage:true,isComponent:true,currentFile:'pages/marketing/socialSink/index/index.js'});require("pages/marketing/socialSink/index/index.js");