var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/change-city-calendar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/change-schedule-fail-modal/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/custom-navigation/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/epidemic-policy-notice/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/half-modal/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/meituan-logo/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/niche/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/no-data/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/notice/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/schedule-type-modal/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/tip/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/voucher-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/xproduct-desc/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/xproduct-list/index',{"component":true,"usingComponents":{"half-modal":"../half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/components/xproduct/index',{"component":true,"usingComponents":{"xproduct":"../xproduct/index","xproduct-list":"../xproduct-list/index","xproduct-desc":"../xproduct-desc/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/alternative-coach/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/bottom/index',{"component":true,"usingComponents":{"voucher":"../voucher/index","half-modal":"../../../../components/half-modal/index","confirm-order-modal":"../confirm-order-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/confirm-order-modal/index',{"component":true,"usingComponents":{"niche":"../../../../components/niche/index","half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/guardian-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/header/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/insurance-list/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/insurance/index',{"component":true,"usingComponents":{"insurance-list":"../insurance-list/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/mobile/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/passenger-new/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/passenger-old/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/terms/index',{"component":true,"usingComponents":{"notice-modal":"../../../../components/notice/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/components/voucher/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/buy/index',{"navigationStyle":"custom","enableFSTCollect":true,"hideCapsuleButtons":true,"enableFSPCollect":true,"enableFSPImageCollect":true,"usingComponents":{"custom-navigation":"../../components/custom-navigation/index","header":"./components/header/index","terms":"./components/terms/index","mobile":"./components/mobile/index","insurance":"./components/insurance/index","voucher":"./components/voucher/index","bottom":"./components/bottom/index","passenger-old":"./components/passenger-old/index","passenger-new":"./components/passenger-new/index","half-modal":"../../components/half-modal/index","meituan-logo":"../../components/meituan-logo/index","xproduct":"../../components/xproduct/index","voucher-dialog":"../../components/voucher-dialog/index","niche":"../../components/niche/index","alternative-coach":"./components/alternative-coach/index","guardian-info":"./components/guardian-info/index","epidemic-policy-notice":"../../components/epidemic-policy-notice/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/calendar/index',{"hideCapsuleButtons":true,"navigationStyle":"custom","enablePullDownRefresh":false,"enableFSTCollect":true,"enableFSPCollect":true,"enableFSPImageCollect":true,"usingComponents":{"custom-navigation":"../../components/custom-navigation/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/city-item-wx-dynamic/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/highlight-name/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/history-box/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/hot-box/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/location-box/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/main/index',{"component":true,"usingComponents":{"search-box":"../.././components/search-box/index","suggest":"../.././components/suggest/index","location-box":"../.././components/location-box/index","history-box":"../.././components/history-box/index","hot-box":"../.././components/hot-box/index","city-item-wx-dynamic":"../.././components/city-item-wx-dynamic/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/search-box/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/components/suggest/index',{"component":true,"usingComponents":{"highlight-name":"../highlight-name/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/city/index',{"hideCapsuleButtons":true,"navigationStyle":"custom","enablePullDownRefresh":false,"enableFSPCollect":true,"enableFSPImageCollect":true,"usingComponents":{"custom-navigation":"../../components/custom-navigation/index","main":"./components/main/index"},"navigationBarTitleText":"选择出发站","navigationBarTextStyle":"black","navigationBarBackgroundColor":"#F6F6F6","backgroundColor":"#F6F6F6","enableFSTCollect":true,"fstIgnoredClassNames":["skeleton-title","skeleton-content"]});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/bottom-bar/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/change-city-modal/index',{"component":true,"usingComponents":{"change-city-calendar":"../../../../components/change-city-calendar/index","custom-navigation":"../../../../components/custom-navigation/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/change-schedule-modal/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index","tip":"../../../../components/tip/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/coupon-content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/filter/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/line-date/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-back-up/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-fold-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-item/index',{"component":true,"usingComponents":{"tip":"../../../../components/tip/index","list-tips-item":"../list-tips-item/index","list-ticket-reserve":"../list-ticket-reserve/index","list-no-data":"../list-no-data/index","meituan-logo":"../../../../components/meituan-logo/index","list-fold-item":"../list-fold-item/index","list-normal-item":"../list-normal-item/index","xproduct-group-tabs":"../xproduct-group-tabs/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-neighbor-route/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-no-data/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-normal-item/index',{"component":true,"usingComponents":{"tip":"../../../../components/tip/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-ticket-reserve/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/list-tips-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/skeleton-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/train-recommend-entry/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/components/xproduct-group-tabs/index',{"component":true,"usingComponents":{"xproduct-desc":"../../../../components/xproduct-desc/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/list/index',{"navigationStyle":"custom","hideCapsuleButtons":true,"enableFSTCollect":true,"fstIgnoredClassNames":["fstIgnored"],"enableFSPCollect":true,"enableFSPImageCollect":true,"usingComponents":{"no-data":"../../components/no-data/index","line-date":"./components/line-date/index","list-item":"./components/list-item/index","meituan-logo":"../../components/meituan-logo/index","top-modal":"./components/change-city-modal/index","half-modal":"../../components/half-modal/index","custom-navigation":"../../components/custom-navigation/index","bottom-bar":"./components/bottom-bar/index","filter":"./components/filter/index","voucher-dialog":"../../components/voucher-dialog/index","list-no-data":"./components/list-no-data/index","list-back-up":"./components/list-back-up/index","coupon-content":"./components/coupon-content/index","niche":"../../components/niche/index","list-neighbor-route":"./components/list-neighbor-route/index","skeleton-item":"./components/skeleton-item/index","change-schedule-modal":"./components/change-schedule-modal/index","change-schedule-fail-modal":"../../components/change-schedule-fail-modal/index","schedule-type-modal":"../../components/schedule-type-modal/index","epidemic-policy-notice":"../../components/epidemic-policy-notice/index","train-recommend-entry":"./components/train-recommend-entry/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/alternative-coach-info/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/announcement/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/banner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/bottom-btn/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index","order-price-detail-modal":"../order-price-detail/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/cancel-order/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/collect-ticket/index',{"component":true,"usingComponents":{"notice-modal":"../../../../components/notice/index","e-ticket":"../e-ticket/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/custom-service/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/e-ticket/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/order-price-detail/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/passengers/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/rebook-ticket/index',{"component":true,"usingComponents":{"select-city-calendar":"../../../../components/change-city-calendar/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/status-tips/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index',{"component":true,"usingComponents":{"half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/train-info/index',{"component":true,"usingComponents":{"notice-modal":"../../../../components/notice/index","half-modal":"../../../../components/half-modal/index","order-price-detail-modal":"../order-price-detail/index","passengers":"../passengers/index","alternative-coach-info":"../alternative-coach-info/index","change-schedule-fail-modal":"../../../../components/change-schedule-fail-modal/index","schedule-type-modal":"../../../../components/schedule-type-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/components/trip-helper/index',{"component":true,"usingComponents":{"notice-modal":"../../../../components/notice/index","half-modal":"../../../../components/half-modal/index"}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/order-detail/index',{"usingComponents":{"custom-navigation":"../../components/custom-navigation/index","no-data":"../../components/no-data/index","status-tips":"./components/status-tips/index","announcement":"./components/announcement/index","trip-helper":"./components/trip-helper/index","collect-ticket":"./components/collect-ticket/index","train-info":"./components/train-info/index","bottom-btn":"./components/bottom-btn/index","meituan-logo":"../../components/meituan-logo/index","voucher-dialog":"../../components/voucher-dialog/index","half-modal":"../../components/half-modal/index","custom-service":"./components/custom-service/index","rebook-ticket":"./components/rebook-ticket/index","cancel-order":"./components/cancel-order/index","banner":"./components/banner/index","ticket-machine-voucher":"./components/ticket-machine-voucher/index","epidemic-policy-notice":"../../components/epidemic-policy-notice/index"},"navigationStyle":"custom","backgroundColor":"#F6F6F6","enablePullDownRefresh":true,"hideCapsuleButtons":true,"enableFSTCollect":true,"enableFSPCollect":true,"enableFSPImageCollect":true});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/passenger/index',{"navigationStyle":"custom","hideCapsuleButtons":true,"usingComponents":{"custom-navigation":"../../components/custom-navigation/index","meituan-logo":"../../components/meituan-logo/index"},"backgroundColor":"#F6F6F6","enableFSTCollect":true,"enableFSPCollect":true,"enableFSPImageCollect":true});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/refund-list/index',{"navigationBarTitleText":"退款详情","navigationBarBackgroundColor":"#F6F6F6","backgroundColor":"#F6F6F6","enablePullDownRefresh":false,"hideCapsuleButtons":true,"enableFSTCollect":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/station/index',{"navigationStyle":"custom","hideCapsuleButtons":true,"enableFSTCollect":true,"enableFSPCollect":true,"enableFSPImageCollect":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('bus-miniprogram/pages/webview/index',{"navigationBarTitleText":"","enablePullDownRefresh":false,"hideCapsuleButtons":true,"enableFSTCollect":true,"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("bus-miniprogram/pages/buy/components/passenger-new/index",["bus-miniprogram/pages/buy/components/passenger-new/item"]);__wxCodeSpace__.addTemplateDependencies("bus-miniprogram/pages/buy/components/passenger-new/item",["bus-miniprogram/pages/buy/components/passenger-new/fold"]);__wxCodeSpace__.addTemplateDependencies("bus-miniprogram/pages/buy/components/passenger-old/index",["bus-miniprogram/pages/buy/components/passenger-old/item"]);__wxCodeSpace__.addTemplateDependencies("bus-miniprogram/pages/order-detail/components/e-ticket/index",["bus-miniprogram/pages/order-detail/components/e-ticket/slide"]);__wxCodeSpace__.addTemplateDependencies("bus-miniprogram/pages/order-detail/components/trip-helper/index",["bus-miniprogram/pages/order-detail/components/trip-helper/helper"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72 || [];
function gz$gwx72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_1)return __WXML_GLOBAL__.ops_cached.$gwx72_1
__WXML_GLOBAL__.ops_cached.$gwx72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-item-fold'])
Z([a,[3,'passenger_fold-list-view '],[[2,'?:'],[[2,'==='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]],[1,'passenger_fold-list-view-trans'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'passenger']],[3,'isShowDelete']],[[2,'!=='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]]])
Z([3,'deleteBeforePassenger'])
Z([3,'passenger_fold-delete-before'])
Z([[7],[3,'index']])
Z([3,'passenger_fold-delete-before-image'])
Z([3,'https://p0.meituan.net/travelcube/1d95727b2b4ed3de79b5a69ddf8d4026594.png'])
Z([3,'unfoldPassengerInfoForm'])
Z([3,'passenger_fold-edit'])
Z(z[5])
Z([3,'EDIT'])
Z([3,'passenger_fold-edit-image'])
Z([3,'https://p0.meituan.net/travelcube/d1860aa4376151f8545f5e3610cd03b8612.png'])
Z([3,'showDeleteModal'])
Z([3,'passenger_fold-delete'])
Z(z[5])
Z([3,'passenger_fold-delete-image'])
Z([3,'https://p0.meituan.net/travelcube/83f19a684c760b44c5576ca25f33aaa2966.png@30w_30h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_1);return __WXML_GLOBAL__.ops_cached.$gwx72_1
}
function gz$gwx72_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_2)return __WXML_GLOBAL__.ops_cached.$gwx72_2
__WXML_GLOBAL__.ops_cached.$gwx72_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-item-new'])
Z([[6],[[7],[3,'passenger']],[3,'canFold']])
Z([[9],[[9],[[8],'passenger',[[7],[3,'passenger']]],[[8],'index',[[7],[3,'index']]]],[[8],'isDeletePassengerIndex',[[7],[3,'isDeletePassengerIndex']]]])
Z([3,'passenger-item-fold'])
Z([3,'passenger-item-new-info-container'])
Z([3,'passenger_new-item-text'])
Z([[2,'&&'],[[6],[[7],[3,'passenger']],[3,'isShowDelete']],[[2,'!=='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]]])
Z([3,'deleteBeforePassenger'])
Z([3,'passenger_new-delete-image'])
Z([[7],[3,'index']])
Z([3,'https://p0.meituan.net/travelcube/1d95727b2b4ed3de79b5a69ddf8d4026594.png'])
Z([[2,'!=='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]])
Z([3,'takePhoto'])
Z([3,'passenger_new-camera'])
Z(z[9])
Z([3,'passenger_new-camera-icon'])
Z([3,'https://p0.meituan.net/travelcube/f264edf27ed33bff960c5af86f094c0c1358.png'])
Z([3,'passenger_new-info'])
Z([a,[3,'passenger_new-item '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrName']]],[[6],[[7],[3,'passenger']],[3,'isFocusName']]],[1,'passenger_new-item-active'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isFocusName']],[1,'passenger_new-item-focus'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isErrName']],[1,'passenger_new-item-error'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrName']]],[[6],[[7],[3,'passenger']],[3,'isFocusName']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]])
Z([3,'clearPassengerName'])
Z([3,'passenger-close-image'])
Z(z[9])
Z([3,'https://p0.meituan.net/travelcube/11832d321e2460b861e4efc374d2c02d1800.png@30w_30h_80q'])
Z([a,z[18][1],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isFocusCard']]],[[6],[[7],[3,'passenger']],[3,'isErrCard']]],[1,'passenger_new-item-active'],[1,'']],z[18][3],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isFocusCard']],[1,'passenger_new-item-focus'],[1,'']],z[18][3],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isErrCard']],[1,'passenger_new-item-error'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrCard']]],[[6],[[7],[3,'passenger']],[3,'isFocusCard']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]])
Z([3,'clearIdNumber'])
Z(z[22])
Z(z[9])
Z(z[24])
Z([[2,'==='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]])
Z([3,'showDeleteModal'])
Z([3,'passenger_new-delete'])
Z(z[9])
Z([a,[3,'right: '],[[2,'?:'],[[2,'==='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]],[1,'0rpx'],[1,'-84rpx']]])
Z([3,'passenger_fold-delete-image'])
Z([3,'https://p0.meituan.net/travelcube/83f19a684c760b44c5576ca25f33aaa2966.png@30w_30h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_2);return __WXML_GLOBAL__.ops_cached.$gwx72_2
}
function gz$gwx72_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_3)return __WXML_GLOBAL__.ops_cached.$gwx72_3
__WXML_GLOBAL__.ops_cached.$gwx72_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-item-old'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_3);return __WXML_GLOBAL__.ops_cached.$gwx72_3
}
function gz$gwx72_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_4)return __WXML_GLOBAL__.ops_cached.$gwx72_4
__WXML_GLOBAL__.ops_cached.$gwx72_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-ticket-slide'])
Z([a,[3,'slide-container '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[7],[3,'index']],[1,undefined]],[[2,'!=='],[[7],[3,'swiperCurrent']],[1,undefined]]],[[2,'!=='],[[7],[3,'index']],[[7],[3,'swiperCurrent']]]],[1,' slide-inactive'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'ticket']],[3,'qrCodeType']],[1,'1']])
Z([3,'slide-qr-code'])
Z([a,[3,'data:image/png;base64,'],[[6],[[7],[3,'ticket']],[3,'qrCodeBase64']]])
Z([3,'slide-bar-code'])
Z([a,z[4][1],z[4][2]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_4);return __WXML_GLOBAL__.ops_cached.$gwx72_4
}
function gz$gwx72_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_5)return __WXML_GLOBAL__.ops_cached.$gwx72_5
__WXML_GLOBAL__.ops_cached.$gwx72_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'helper-content'])
Z(z[0])
Z([3,'helper-title'])
Z([[6],[[7],[3,'tripHelper']],[3,'refundAmount']])
Z([[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'tripHelperType']],[[6],[[7],[3,'TRIP_HELPER_TYPE']],[3,'RETURN_TICKET']]])
Z([3,'handleNoticeModal'])
Z([3,'helper-title-icon'])
Z([3,'https://p0.meituan.net/travelcube/749ba714a47e5cef6c82835ff8d952491098.png'])
Z([[6],[[7],[3,'tripHelper']],[3,'subTitle']])
Z([[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'URGE_RETURN_TICKET']]])
Z([[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'URGE_ISSUE_TICKET']]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'URGE_RETURN_TICKET_DISABLE']]],[[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'URGE_ISSUE_TICKET_DISABLE']]]])
Z([[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'REFUND_MONEY_DETAIL']]])
Z([[2,'==='],[[6],[[7],[3,'tripHelper']],[3,'btnType']],[[6],[[7],[3,'TRIP_HELPER_BTN_TYPE']],[3,'EPIDEMIC_POLICY_BTN']]])
Z([3,'handleEpidemicPolicyModal'])
Z([3,'helper-text-btn'])
Z([3,'helper-text-icon'])
Z([3,'https://p0.meituan.net/travelcube/1c4a34a0ee45d9b6618a9e9ba300cfa6726.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_5);return __WXML_GLOBAL__.ops_cached.$gwx72_5
}
__WXML_GLOBAL__.ops_set.$gwx72=z;
__WXML_GLOBAL__.ops_init.$gwx72=true;
var nv_require=function(){var nnm={"p_./bus-miniprogram/components/epidemic-policy-notice/index.wxs":np_0,"p_./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxs":np_1,"p_./bus-miniprogram/pages/buy/components/passenger-old/index.wxs":np_2,"p_./bus-miniprogram/pages/city/components/main/index.wxs":np_3,"p_./bus-miniprogram/pages/list/components/list-no-data/index.wxs":np_4,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./bus-miniprogram/components/epidemic-policy-notice/index.wxml']={};
f_['./bus-miniprogram/components/epidemic-policy-notice/index.wxml']['fold'] =f_['./bus-miniprogram/components/epidemic-policy-notice/index.wxs'] || nv_require("p_./bus-miniprogram/components/epidemic-policy-notice/index.wxs");
f_['./bus-miniprogram/components/epidemic-policy-notice/index.wxml']['fold']();

f_['./bus-miniprogram/components/epidemic-policy-notice/index.wxs'] = nv_require("p_./bus-miniprogram/components/epidemic-policy-notice/index.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_foldList = (function (nv_folder,nv_originalList){return(nv_folder ? nv_originalList.nv_slice(0,2):nv_originalList)});nv_module.nv_exports.nv_splitDetail = (function (nv_detail){return(nv_detail && nv_detail.nv_replace(nv_getRegExp('\n','g'),'\x3cbr\x3e'))});return nv_module.nv_exports;}

f_['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml']={};
f_['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml']['encryption'] =f_['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxs'] || nv_require("p_./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxs");
f_['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml']['encryption']();

f_['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxs'] = nv_require("p_./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxs");
function np_1(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_splitNumberWithSpace = (function (nv_number,nv_mod){nv_mod=undefined===nv_mod?'idNumber':nv_mod;if (nv_mod === 'idNumber'){return(nv_number.nv_slice(0,6) + ' ' + nv_number.nv_slice(6,14) + ' ' + nv_number.nv_slice(-4))} else {return(nv_number.nv_slice(0,3) + ' ' + nv_number.nv_slice(3,7) + ' ' + nv_number.nv_slice(-4))}});return nv_module.nv_exports;}

f_['./bus-miniprogram/pages/buy/components/passenger-old/index.wxs'] = nv_require("p_./bus-miniprogram/pages/buy/components/passenger-old/index.wxs");
function np_2(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_encryptIdNumber = (function (nv_idNumber){return(nv_idNumber.nv_replace(nv_getRegExp('(\x5cd{5})\x5cd*([0-9a-zA-Z]{3})','g'),'$1**********$2'))});return nv_module.nv_exports;}

f_['./bus-miniprogram/pages/buy/components/passenger-old/item.wxml']={};
f_['./bus-miniprogram/pages/buy/components/passenger-old/item.wxml']['encryption'] =f_['./bus-miniprogram/pages/buy/components/passenger-old/index.wxs'] || nv_require("p_./bus-miniprogram/pages/buy/components/passenger-old/index.wxs");
f_['./bus-miniprogram/pages/buy/components/passenger-old/item.wxml']['encryption']();

f_['./bus-miniprogram/pages/city/components/main/index.wxml']={};
f_['./bus-miniprogram/pages/city/components/main/index.wxml']['slide'] =f_['./bus-miniprogram/pages/city/components/main/index.wxs'] || nv_require("p_./bus-miniprogram/pages/city/components/main/index.wxs");
f_['./bus-miniprogram/pages/city/components/main/index.wxml']['slide']();

f_['./bus-miniprogram/pages/city/components/main/index.wxs'] = nv_require("p_./bus-miniprogram/pages/city/components/main/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_wordList = [];var nv_itemLen = 0;var nv_top = 0;var nv_itemHeight = 0;var nv_movingWord = '';var nv_viewWord = '';nv_module.nv_exports.nv_change = (function (nv_curr,nv_prev){if (nv_JSON.nv_stringify(nv_prev) === nv_JSON.nv_stringify(nv_curr)){return};nv_wordList = nv_curr.nv_wordList;nv_itemLen = nv_curr.nv_itemLen;nv_top = nv_curr.nv_top;nv_itemHeight = nv_curr.nv_itemHeight});nv_module.nv_exports.nv_view = (function (){if (nv_movingWord){nv_viewWord = nv_movingWord;return(nv_viewWord)};return(nv_viewWord)});function nv_active(nv_ownerInstance,nv_index){var nv_instances = nv_ownerInstance.nv_selectAllComponents('.letter-pair');var nv_icon = nv_ownerInstance.nv_selectAllComponents('.letter-big-icon')[((nt_0=(nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || nv_ownerInstance.nv_selectAllComponents('.letter-big-text')[((nt_1=(nv_index - nv_wordList.nv_indexOf('word_A')),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))];var nv_bubble = nv_ownerInstance.nv_selectAllComponents('.letter-big-bubble')[((nt_2=(nv_index),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))];if (nv_instances[((nt_3=(nv_index),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] && nv_icon && nv_bubble){nv_instances[((nt_4=(nv_index),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))].nv_setStyle(({'nv_background':'rgba(255,209,0,1)','nv_border-radius':'50%',}));nv_icon.nv_setStyle(({'nv_visibility':'visible',}));nv_bubble.nv_setStyle(({'nv_visibility':'visible',}))}};function nv_deactive(nv_ownerInstance,nv_index){var nv_instances = nv_ownerInstance.nv_selectAllComponents('.letter-pair');var nv_icon = nv_ownerInstance.nv_selectAllComponents('.letter-big-icon')[((nt_5=(nv_index),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))] || nv_ownerInstance.nv_selectAllComponents('.letter-big-text')[((nt_6=(nv_index - nv_wordList.nv_indexOf('word_A')),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))];var nv_bubble = nv_ownerInstance.nv_selectAllComponents('.letter-big-bubble')[((nt_7=(nv_index),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))];if (nv_instances[((nt_8=(nv_index),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] && nv_icon && nv_bubble){nv_instances[((nt_9=(nv_index),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))].nv_setStyle(({'nv_background':'transparent','nv_border-radius':'0',}));nv_icon.nv_setStyle(({'nv_visibility':'hidden',}));nv_bubble.nv_setStyle(({'nv_visibility':'hidden',}))}};nv_module.nv_exports.nv_letterTap = (function (nv_event,nv_ownerInstance){var nv_offsetTop = nv_event.nv_target.nv_offsetTop;var nv_index = Math.nv_floor(nv_offsetTop / nv_itemHeight) || 0;if (nv_index < 0 || nv_index >= nv_itemLen){return};var nv_word = nv_wordList[((nt_10=(nv_index),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))];nv_movingWord = nv_word;nv_ownerInstance.nv_callMethod('getMovingWord',nv_word)});nv_module.nv_exports.nv_touchmove = (function (nv_event,nv_ownerInstance){var nv_touch = nv_event.nv_touches[(0)] || nv_event.nv_changedTouches[(0)];var nv_y = nv_touch.nv_pageY;var nv_offsetTop = nv_y - nv_top;var nv_index = Math.nv_floor(nv_offsetTop / nv_itemHeight) || 0;if (nv_index < 0 || nv_index >= nv_itemLen){return};var nv_word = nv_wordList[((nt_13=(nv_index),null==nt_13?undefined:'number'=== typeof nt_13?nt_13:"nv_"+nt_13))];if (nv_movingWord === nv_word){return};nv_movingWord = nv_word;nv_ownerInstance.nv_callMethod('getMovingWord',nv_word);for(var nv_i = 0;nv_i < nv_wordList.nv_length;nv_i++){nv_deactive(nv_ownerInstance,nv_i);if (nv_i === nv_index){nv_active(nv_ownerInstance,nv_index)}}});nv_module.nv_exports.nv_touchend = (function (nv_event,nv_ownerInstance){nv_movingWord = '';nv_viewWord = '';for(var nv_i = 0;nv_i < nv_wordList.nv_length;nv_i++){nv_deactive(nv_ownerInstance,nv_i)}});return nv_module.nv_exports;}

f_['./bus-miniprogram/pages/list/components/list-no-data/index.wxml']={};
f_['./bus-miniprogram/pages/list/components/list-no-data/index.wxml']['fold'] =f_['./bus-miniprogram/pages/list/components/list-no-data/index.wxs'] || nv_require("p_./bus-miniprogram/pages/list/components/list-no-data/index.wxs");
f_['./bus-miniprogram/pages/list/components/list-no-data/index.wxml']['fold']();

f_['./bus-miniprogram/pages/list/components/list-no-data/index.wxs'] = nv_require("p_./bus-miniprogram/pages/list/components/list-no-data/index.wxs");
function np_4(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_foldList = (function (nv_folder,nv_originalList){return(nv_folder ? nv_originalList.nv_slice(0,2):nv_originalList)});return nv_module.nv_exports;}

var x=['./bus-miniprogram/pages/buy/components/passenger-new/fold.wxml','./bus-miniprogram/pages/buy/components/passenger-new/item.wxml','./fold.wxml','./bus-miniprogram/pages/buy/components/passenger-old/item.wxml','./bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml','./bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml'];d_[x[0]]={}
d_[x[0]]["passenger-item-fold"]=function(e,s,r,gg){
var z=gz$gwx72_1()
var b=x[0]+':passenger-item-fold'
r.wxVkey=b
gg.f=$gdc(f_["./bus-miniprogram/pages/buy/components/passenger-new/fold.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'view',['catchtap',3,'class',1,'data-index',2],[],e,s,gg)
var fE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
}
var cF=_mz(z,'view',['catchtap',8,'class',1,'data-index',2,'data-type',3],[],e,s,gg)
var hG=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(cF,hG)
_(oB,cF)
var oH=_mz(z,'view',['catchtap',14,'class',1,'data-index',2],[],e,s,gg)
var cI=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(oH,cI)
_(oB,oH)
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx72_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["passenger-item-new"]=function(e,s,r,gg){
var z=gz$gwx72_2()
var b=x[1]+':passenger-item-new'
r.wxVkey=b
gg.f=$gdc(f_["./bus-miniprogram/pages/buy/components/passenger-new/item.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,3,e,s,gg)
var fE=_gd(x[1],oD,e_,d_)
if(fE){
var cF=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[1],1,153)
}
else{oB.wxVkey=2
var hG=_n('view')
_rz(z,hG,'class',4,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',5,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,6,e,s,gg)){oJ.wxVkey=1
var aL=_mz(z,'image',['catchtap',7,'class',1,'data-index',2,'src',3],[],e,s,gg)
_(oJ,aL)
}
var lK=_v()
_(cI,lK)
if(_oz(z,11,e,s,gg)){lK.wxVkey=1
var tM=_mz(z,'view',['catchtap',12,'class',1,'data-index',2],[],e,s,gg)
var eN=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(tM,eN)
_(lK,tM)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
_(hG,cI)
var bO=_n('view')
_rz(z,bO,'class',17,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',18,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,19,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,20,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'image',['bindtap',21,'class',1,'data-index',2,'src',3],[],e,s,gg)
_(oR,fS)
}
xQ.wxXCkey=1
oR.wxXCkey=1
oR.wxXCkey=3
_(bO,oP)
var cT=_n('view')
_rz(z,cT,'class',25,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,26,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,27,e,s,gg)){oV.wxVkey=1
var cW=_mz(z,'image',['bindtap',28,'class',1,'data-index',2,'src',3],[],e,s,gg)
_(oV,cW)
}
hU.wxXCkey=1
oV.wxXCkey=1
oV.wxXCkey=3
_(bO,cT)
_(hG,bO)
var oH=_v()
_(hG,oH)
if(_oz(z,32,e,s,gg)){oH.wxVkey=1
}
var oX=_mz(z,'view',['catchtap',33,'class',1,'data-index',2,'style',3],[],e,s,gg)
var lY=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
_(oX,lY)
_(hG,oX)
oH.wxXCkey=1
_(oB,hG)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx72_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
d_[x[3]]["passenger-item-old"]=function(e,s,r,gg){
var z=gz$gwx72_3()
var b=x[3]+':passenger-item-old'
r.wxVkey=b
gg.f=$gdc(f_["./bus-miniprogram/pages/buy/components/passenger-old/item.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx72_3()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["e-ticket-slide"]=function(e,s,r,gg){
var z=gz$gwx72_4()
var b=x[4]+':e-ticket-slide'
r.wxVkey=b
gg.f=$gdc(f_["./bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xC,oD)
}
else{xC.wxVkey=2
var fE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx72_4()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["helper-content"]=function(e,s,r,gg){
var z=gz$gwx72_5()
var b=x[5]+':helper-content'
r.wxVkey=b
gg.f=$gdc(f_["./bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var hG=_n('view')
_rz(z,hG,'class',1,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,4,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'image',['catchtap',5,'class',1,'src',2],[],e,s,gg)
_(lK,aL)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(r,hG)
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,10,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,13,e,s,gg)){cF.wxVkey=1
var tM=_mz(z,'button',['catchtap',14,'class',1],[],e,s,gg)
var eN=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(tM,eN)
_(cF,tM)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx72_5()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/fold.wxml'] = [$gwx72, './bus-miniprogram/pages/buy/components/passenger-new/fold.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/fold.wxml'] = $gwx72( './bus-miniprogram/pages/buy/components/passenger-new/fold.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/item.wxml'] = [$gwx72, './bus-miniprogram/pages/buy/components/passenger-new/item.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/item.wxml'] = $gwx72( './bus-miniprogram/pages/buy/components/passenger-new/item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-old/item.wxml'] = [$gwx72, './bus-miniprogram/pages/buy/components/passenger-old/item.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-old/item.wxml'] = $gwx72( './bus-miniprogram/pages/buy/components/passenger-old/item.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml'] = [$gwx72, './bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml'] = $gwx72( './bus-miniprogram/pages/order-detail/components/e-ticket/slide.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml'] = [$gwx72, './bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml'] = $gwx72( './bus-miniprogram/pages/order-detail/components/trip-helper/helper.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/account.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.loginSdk=exports.gotoMMPLogin=exports.getUserInfo=exports.getUserId=exports.getUUID=exports.getToken=exports.checkLogin=exports.checkAccount=void 0;var t=e(require("../config/env")),n=e(require("../npm/@mtfe/fake-account-sdk/index.js")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),r=t.default.context,u=exports.loginSdk=n.default;o.loginSdk=u;var i=getApp(),s=exports.gotoMMPLogin=function(){return Promise.race([u.login({}),new Promise((function(e){setTimeout((function(){e()}),12e5)}))])},c=exports.checkLogin=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.login,n=void 0!==t&&t;return new Promise((function(e,t){u.getAuthInfo().then((function(o){return o?e(o):n?s().then((function(n){return n?e(n):t()})).catch((function(){return t()})):e({uuid:"",token:"",userId:"",openId:""})})).catch((function(e){return t(e)}))}))};exports.checkAccount=function(){return r.isMMP?c({login:!0}):i.login()},exports.getUUID=function(){return i.globalData.uuid?Promise.resolve(i.globalData.uuid):i.getUUID()},exports.getToken=function(){if(t.default.context.isMMP)return u.getAuthInfo();var e=i.globalData.token;return Promise.resolve({token:e})},exports.getUserId=function(){if(t.default.context.isMMP)return u.getAuthInfo();var e=i.globalData.userId;return Promise.resolve({userId:e})},exports.getUserInfo=function(){if(t.default.context.isMMP)return o.getStorageSync("userInfo")||{};var e=getApp().accountSDK,n=e.getAuthInfoSync()||{};return n.openId=e.getWxIdsSync().openId||"",n};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/account.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/lx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),a=!1;exports.default=(a||(a=!0,t.default.trafficPageView=function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t.default.pageView(e,a,{category:"traffic"})},t.default.trafficPageDisappear=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.default.pageDisappear(e)},t.default.trafficModuleClick=function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t.default.moduleClick(e,a,{category:"traffic"})},t.default.trafficModuleView=function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t.default.moduleView(e,a,{category:"traffic"})},t.default.trafficOrder=function(e){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",f=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};t.default.order(e,a,f,{category:"traffic"})},t.default.trafficTag=function(e){t.default.setTag("traffic",e)}),t.default);
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/lx.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.getWeixinParam=exports.Pay=void 0;var r=e(require("./request/request")),t=e(require("../config/env")),n=require("../utils/tools"),i=require("../config/project"),a=e(require("./lx")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),u=exports.getWeixinParam=function(){var e=getApp().globalData,r=e.appid,t=e.openId,n=e.uuid,a=o.getSystemInfoSync();return{openid:t,appId:r,appType:"weixin",appPlatform:a.platform,sdkVersion:a.version,uuid:n,coachSource:i.APP_SOURCE,payReturnUrl:"weixin"}},p=function(e,n){var i=e&&e.isFromChangeSchedule?"bus.payChangeOrder":"bus.payOrder";return new Promise((function(a,u){(0,r.default)(i,{data:Object.assign(e,n),query:n,method:"POST",showLoading:!0,ignoreBusinessError:!0,extractData:!1}).then((function(e){0!==e.status?u(e):function(e){return new Promise((function(r,n){if(t.default.context.isMMP){var i=e||{},a=i.tradeNo,u=void 0===a?"":a,p=i.payToken,s=void 0===p?"":p;u&&s?o.mtRequestPayment({tradeno:u,payToken:s,success:function(e){r(e)},fail:function(e){n(e)}}):n()}else{var c=JSON.parse(e&&e.wechatUrl||"{}");o.requestPayment({timeStamp:c.timeStamp,nonceStr:c.nonceStr,package:c.package,signType:c.signType||"MD5",paySign:c.paySign,success:function(e){r(e)},fail:function(e){n(e)}})}}))}(e&&e.data).then((function(e){a(e)})).catch((function(e){u(e)}))}))}))};exports.Pay=function(e){return e&&e.orderId&&a.default.trafficOrder("b_dEgg2",e.orderId,{order_id:e.orderId}),t.default.context.isMMP?new Promise((function(e,r){(0,n.getSystemInfo)().then((function(r){var t=r.SDKVersion,n=void 0===t?"":t,a=r.platform,o=void 0===a?"":a,u=r.uuid;e({appType:"mmp",appPlatform:o,sdkVersion:n,uuid:void 0===u?"":u,coachSource:i.APP_SOURCE,payReturnUrl:"mmp"})})).catch((function(){r()}))})).then((function(r){return p(e,r)})):p(e,u())};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/pay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/payErr.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.handlePayError=void 0;var e=require("./route"),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),t=11002;exports.handlePayError=function(a,i){if(a&&void 0!==a.status){var o=i.departureCityName,s=void 0===o?"":o,n=i.arrivalCityName,u=void 0===n?"":n,d="知道了",m=null;a.status===t&&(d="更换车次",m=function(r){r.confirm&&(0,e.goListPage)({departureCityName:s,arrivalCityName:u})}),r.showModal({title:"提示",content:a.message||a.msg,showCancel:!1,confirmText:d,success:m})}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/payErr.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/request/cookie.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});exports.default={getAllCookie:function(){var t={};try{t=e.getStorageSync("cookie"),t=JSON.parse(t)}catch(e){t={}}return t}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/request/cookie.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/request/qs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../@babel/runtime/helpers/typeof"),e=function(r){function e(n){if(t[n])return t[n].exports;var o=t[n]={exports:{},id:n,loaded:!1};return r[n].call(o.exports,o,o.exports,e),o.loaded=!0,o.exports}var t={};return e.m=r,e.c=t,e.p="",e(0)}([function(r,e,t){e.decode=e.parse=t(1),e.encode=e.stringify=t(2)},function(r){function e(r,e){return Object.prototype.hasOwnProperty.call(r,e)}r.exports=function(r,n,o,u){n=n||"&",o=o||"=";var a={};if("string"!=typeof r||0===r.length)return a;var c=/\+/g;r=r.split(n);var i=1e3;u&&"number"==typeof u.maxKeys&&(i=u.maxKeys);var p=r.length;i>0&&p>i&&(p=i);for(var s=0;p>s;++s){var f,l,d,y,v=r[s].replace(c,"%20"),m=v.indexOf(o);m>=0?(f=v.substr(0,m),l=v.substr(m+1)):(f=v,l=""),d=decodeURIComponent(f),y=decodeURIComponent(l),e(a,d)?t(a[d])?a[d].push(y):a[d]=[a[d],y]:a[d]=y}return a};var t=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)}},function(e){function t(r,e){if(r.map)return r.map(e);for(var t=[],n=0;n<r.length;n++)t.push(e(r[n],n));return t}var n=function(e){switch(r(e)){case"string":return e;case"boolean":return e?"true":"false";case"number":return isFinite(e)?e:"";default:return""}};e.exports=function(e,a,c,i){return a=a||"&",c=c||"=",null===e&&(e=void 0),"object"===r(e)?t(u(e),(function(r){var u=encodeURIComponent(n(r))+c;return o(e[r])?t(e[r],(function(r){return u+encodeURIComponent(n(r))})).join(a):u+encodeURIComponent(n(e[r]))})).join(a):i?encodeURIComponent(n(i))+c+encodeURIComponent(n(e)):""};var o=Array.isArray||function(r){return"[object Array]"===Object.prototype.toString.call(r)},u=Object.keys||function(r){var e=[];for(var t in r)Object.prototype.hasOwnProperty.call(r,t)&&e.push(t);return e}}]);module.exports=e;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/request/qs.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/request/req.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../@babel/runtime/helpers/possibleConstructorReturn"),r=require("../../../@babel/runtime/helpers/getPrototypeOf"),n=require("../../../@babel/runtime/helpers/inherits"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/slicedToArray"),u=require("../../../@babel/runtime/helpers/typeof"),o=require("../../../@babel/runtime/helpers/classCallCheck"),l=require("../../../@babel/runtime/helpers/createClass"),s=e(require("../../config/env")),c=e(require("../../config/api")),p=e(require("./qs")),f=e(require("./cookie")),h=require("../../../npm/@dp/owl-wxapp/es6/index.js");function d(e,n,i){return n=r(n),t(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(n,i||[],r(e).constructor):n.apply(e,i))}var v=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),_=getApp().$env||"pro",y={timer:0,map:{}},g=function(){function e(){o(this,e)}return l(e,[{key:"header",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return"object"===u(e)&&(this._header=Object.assign(e,this._header)),this}},{key:"loading",value:function(e,t){return"boolean"==typeof e&&(this._loading.enable=e),"string"==typeof t&&(this._loading.text=t),this}},{key:"stream",value:function(e){return this._streamRelease(),this._stream=!1==!e,this}},{key:"get",value:function(e,t,r){var n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};return this._request(e,"GET",t,r,n)}},{key:"post",value:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},a=arguments.length>5?arguments[5]:void 0;return n["content-type"]||(n["content-type"]=a||"application/json"),this._request(e,"POST",t,r,n,i)}},{key:"_streamRelease",value:function(){y.timer||(y.timer=setInterval((function(){for(var e in y.map)y.map.hasOwnProperty(e)&&Date.now()-y.map[e]>6e3&&delete y.map[e]}),666))}},{key:"_forward",value:function(e,t){var r=e.split("."),n=a(r,1)[0],i=void 0===n?"":n,u=s.default[i][s.default.getEnv()||"production"]||s.default[i],o=u.base,l=u.forworad;"string"==typeof o&&(o=[o]);var c=t;/^https?:\/\//.test(c)||(c=o[0]+c);var p=!0;return o.forEach((function(e){0===c.indexOf(e)&&(p=!1)})),p&&(this._header["x-url"]=c,c=l||c),c}},{key:"_setHeader",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return this._header=Object.assign(e,this._header),this._header}},{key:"_setCookie",value:function(){var e=p.default.stringify(f.default.getAllCookie(),";","=");return""!==e&&(this._header.Cookie=e),this._header}},{key:"_hasApiRule",value:function(e){return"object"===u(this._getApiRule(e))}},{key:"_getApiRule",value:function(e){var t=c.default;return e.split(".").forEach((function(e){t=t&&t[e]})),t}},{key:"_loadMock",value:function(e){var t,r=this._getApiRule(e).mock,n=e.split("."),i=a(n,1)[0];try{t=require("../".concat(i,"/mock/").concat(r,".js"))}catch(e){t={}}return t}},{key:"_isMock",value:function(e){var t=!1,r=this._getApiRule(e);return r&&"dev"===_&&r.hasOwnProperty("mock")&&(t=!0),t}},{key:"_getAttach",value:function(e){var t={},r=this._getApiRule(e);return r&&(r.hasOwnProperty(_)&&"pro"!==_||!r.hasOwnProperty("attach")||(t=r.attach)),t}},{key:"_filterWild",value:function(e){var t={};if("object"===u(e))for(var r in e)/^\$/.test(r)||(t[r]=e[r]);else t=e;return t}},{key:"_wildFilter",value:function(e,t){var r=e;if(/\/\$\w.*(\w|\?|\/)/.test(e)&&"object"===u(t)){var n=[],i=e;i=i.replace(/(\?|#).*/,"").replace(/.*\/\//,""),/\$/g.test(i)&&(n=i.split("/")),n.length>1&&n.forEach((function(e){if(/^\$/g.test(e)){var n=e.replace(/\s/g,"");t.hasOwnProperty(n)&&(r=r.replace(n,t[n]))}}))}return r}},{key:"_urlParamReplace",value:function(e,t){return e.replace(/\$\{([^}]+)\}/g,(function(e,r){return t[r]}))}},{key:"_selectApi",value:function(e){var t=null,r=this._getApiRule(e);return r&&(r.hasOwnProperty(_)?t=r[_]:r.hasOwnProperty("pro")&&(t=r.pro)),t}},{key:"_request",value:function(e,t,r){var n=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},a=arguments.length>4&&void 0!==arguments[4]?arguments[4]:{},u=arguments.length>5?arguments[5]:void 0,o=this;return new Promise((function(l,c){if(o._stream){if(y.map.hasOwnProperty(e))return c({});y.map[e]=Date.now()}function f(t){o._loading.enable&&v.hideToast(),o._stream&&y.map.hasOwnProperty(e)&&delete y.map[e],200===t.statusCode&&t.data?l(t.data):c(t)}if(o._loading.enable&&v.showToast({title:o._loading.text,icon:"loading",duration:1e4}),o._isMock(e))return f(o._loadMock(e));var d={},_={},g=o._getAttach(e);"GET"===t?d=Object.assign(n,g):(d=g,_=n);var m=o._selectApi(e);d=o._filterWild(d);var k=o._wildFilter(m,n);k=o._urlParamReplace(k,d),u&&(d=Object.assign(d,u||{}));var b=p.default.stringify(d),q=k.indexOf("?")>0?"&":"?";k=k+q+b,k=o._forward(e,k),o._setHeader(a),o._setCookie();var w={url:k,data:_,method:t,header:o._header,timeout:r,success:function(e){f(e)},fail:function(e){c(e)}};return s.default.context.isMMP?(0,h.request)(i(i({},w),{},{isRequest:!0,reportError:function(e){var t=e&&e.data,r=t&&t.status;return r||0===Number(r)||(r=999),{code:r,ignoreAjaxError:!1,log:t&&t.msg||e.errMsg||"兜底未知文案"}}})):v.request(w)}))}}]),e}(),m=function(e){function t(){var e;return o(this,t),(e=d(this,t))._header={},e._loading={enable:!1,text:"加载中"},e._stream=!1,e}return n(t,g),l(t,[{key:"_init",value:function(){return this}}]),t}(),k=function(e){function t(){return o(this,t),d(this,t,arguments)}return n(t,m),l(t,null,[{key:"header",value:function(){var e=this._init();return e.header.apply(e,arguments)}},{key:"loading",value:function(){var e=this._init();return e.loading.apply(e,arguments)}},{key:"stream",value:function(){var e=this._init();return e.stream.apply(e,arguments)}},{key:"post",value:function(){var e=this._init();return e.post.apply(e,arguments)}},{key:"get",value:function(){var e=this._init();return e.get.apply(e,arguments)}},{key:"_init",value:function(){return new m}}]),t}();exports.default=k;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/request/req.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/request/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("./req")),r=require("../../config/project"),i=e(require("../utm-tags")),n=e(require("../../config/env")),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});i.default.init();var o=0;function u(e){var u,s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},d=s.showCodeError,c=void 0===d||d,f=s.extractData,l=void 0===f||f,v=s.method,g=void 0===v?"GET":v,m=s.isStream,p=void 0!==m&&m,h=s.showLoading,q=void 0!==h&&h,I=s.ignoreBusinessError,P=void 0!==I&&I,_=s.timeout,b=g.toUpperCase(),j=function(e){a.showModal({title:"提示",content:e.message||e.msg,showCancel:!1,confirmText:"知道了"})},x=function(e){return void 0!==e.status?parseInt(e.status)!==parseInt(o)&&!P&&c?(j(e),null):l?e.data:e:void 0!==e.code?parseInt(e.code)!==parseInt(o)&&!P&&c?(j(e),null):l?e.body:e:l?e.data:e},T={};if(n.default.context.isMMP){var w=a.getAccountInfoSync();if(w&&w.miniProgram){var E=w.miniProgram,M=E.appId,y=void 0===M?"":M,A=E.envVersion,C=void 0===A?"":A,O=E.version,U=void 0===O?"":O,k=E.release,D=void 0===k?"":k;T={appId:y,envVersion:C,version:U,release:D}}}if("GET"===b)return s.data=s.data||{},u=Object.assign({},i.default.getTags(),s.data,T),t.default.loading(q).stream(p).get(e,_,u).then((function(e){return x(e)}),(function(e){return Promise.reject(e)}));var G=Object.assign({},i.default.getTags(),s.query),S=Object.assign({utm_campaign:r.APP_NAME,miniPackageInfo:T},s.data);return S.traffic_source&&(G.traffic_source=S.traffic_source),t.default.loading(q).stream(p).post(e,_,S,s.header||{},G).then((function(e){return x(e)}),(function(e){return Promise.reject(e)}))}module.exports=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return Promise.all([i.default._initToken(),i.default._initUserId(),i.default._initUuid()]).then((function(){return u(e,t)}),(function(){return u(e,t)}))};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/request/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/request/upload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/slicedToArray"),n=e(require("./qs")),i=e(require("../utm-tags")),a=e(require("../../config/api")),u=e(require("../../config/env")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),f=getApp().$env||"pro";function l(e,r){var n=e.split("."),i=t(n,1)[0],a=void 0===i?"":i,o=u.default[a][u.default.getEnv()||"production"]||u.default[a],f=o.base,l=o.forworad;"string"==typeof f&&(f=[f]);var s=r;/^https?:\/\//.test(s)||(s=f[0]+s);var c=!0;return f.forEach((function(e){0===s.indexOf(e)&&(c=!1)})),c&&(s=l||s),s}function s(e){var t={};if("object"===r(e))for(var n in e)/^\$/.test(n)||(t[n]=e[n]);else t=e;return t}function c(e,t){var n=e;if(/\/\$\w.*(\w|\?|\/)/.test(e)&&"object"===r(t)){var i=[],a=e;a=a.replace(/(\?|#).*/,"").replace(/.*\/\//,""),/\$/g.test(a)&&(i=a.split("/")),i.length>1&&i.forEach((function(e){if(/^\$/g.test(e)){var r=e.replace(/\s/g,"");t.hasOwnProperty(r)&&(n=n.replace(r,t[r]))}}))}return n}function p(e,r){return e.replace(/\$\{([^}]+)\}/g,(function(e,t){return r[t]}))}function d(e){var r=null,t=function(e){var r=a.default;return e.split(".").forEach((function(e){r=r&&r[e]})),r}(e);return t&&(t.hasOwnProperty(f)?r=t[f]:t.hasOwnProperty("pro")&&(r=t.pro)),r}function v(e,r,t){var a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{},u=Object.assign({},i.default.getTags(),a.query),f=d(e);u=s(u);var v=c(f,a);v=p(v,u);var g=n.default.stringify(u),h=v.indexOf("?")>0?"&":"?";return v=l(e,v=v+h+g),new Promise((function(e,n){return o.uploadFile({url:v,filePath:r,name:"file",formData:t,success:function(r){var t;200===(t=r).statusCode&&t.data?e(JSON.parse(t.data)):n(t)},fail:function(e){n(e)}})}))}module.exports=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return Promise.all(i.default._initToken(),i.default._initUserId(),i.default._initUuid()).then((function(){return v(e,r.filePath,r.formData,r.query)})).catch((function(){return v(e,r.filePath,r.formData,r.query)}))};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/request/upload.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/route.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.openPageH5V2=exports.openPageH5=exports.openH5StationPage=exports.onShareAppMessage=exports.jumpToNativeOrH5=exports.goTrainListPage=exports.goToRefundList=exports.goToOrderDetail=exports.goToFreeTicketActivity=exports.goStationPage=exports.goPassengerPage=exports.goNavPage=exports.goMeituanPage=exports.goListPage=exports.goHomePage=exports.goCustomServicePage=exports.goBuyPage=void 0;var t=require("../../@babel/runtime/helpers/objectSpread2"),o=e(require("./request/qs")),n=require("../config/project"),a=require("../config/business"),i=e(require("../config/env")),r=require("../utils/tools"),s=e(require("../utils/util")),c=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),u=(exports.goListPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t="".concat(n.LIST_URL,"?").concat(o.default.stringify(e));c.navigateTo({url:t})},exports.goHomePage=function(){i.default.context.isMMP?c.openLink({url:n.HOME_PAGE_URL}):c.navigateTo({url:n.HOME_PAGE_URL})},exports.goTrainListPage=function(e){if(i.default.context.isMMP){var t="".concat(n.TRAIN_LIST_PAGE_URL,"&param=").concat(encodeURIComponent(e));c.openLink({url:t})}else c.navigateTo({url:"".concat(n.TRAIN_LIST_PAGE_URL,"?").concat(e)})},exports.goMeituanPage=function(){i.default.context.isMMP?c.openLink({url:n.MEITUAN_PAGE_URL}):c.navigateTo({url:n.MEITUAN_PAGE_URL})},exports.goBuyPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t="".concat(n.BUY_URL,"?").concat(o.default.stringify(e));c.navigateTo({url:t})},exports.goPassengerPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"ADD",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};t&&t.id&&c.setStorageSync("/bus/edit-passenger",t);var i="".concat(n.PASSENGER_URL,"?").concat(o.default.stringify({type:e,passengerId:t?t.id:""}));c.navigateTo({url:i,events:a})},exports.goToOrderDetail=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=i.isRedirect,s=void 0!==r&&r,u=t(t({},e),{},{fromSource:a.ORDER_DETAIL_PAGE_SOURCE}),l="".concat(n.ORDER_DETAIL_URL,"?").concat(o.default.stringify(u));s?c.redirectTo({url:l}):c.navigateTo({url:l})},exports.goToFreeTicketActivity=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t="".concat(n.FREE_TICKET_ACTIVITY,"?").concat(o.default.stringify(e));c.navigateTo({url:t})},exports.goToRefundList=function(e){c.navigateTo({url:"".concat(n.REFUND_TICKET_PROCESS,"?orderId=").concat(e)})},exports.onShareAppMessage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.from;return"menu"===t?{title:"我正在用美团预订汽车票",path:n.INDEX_URL}:{}},exports.goNavPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null;if(i.default.context.isMMP){var t="imeituan://www.meituan.com/mapchannel/route".concat("?",o.default.stringify({mapsource:"busticket",dname:e?e.stationName:"",dlat:e?e.latitude:"",dlon:e?e.longitude:""}));c.openLink({url:t})}else c.openLocation({latitude:parseFloat(e.latitude),longitude:parseFloat(e.longitude),name:e.stationName?e.stationName:"",address:e.stationAddress?e.stationAddress:""})},exports.goStationPage=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:null,t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:null;if(i.default.context.isMMP&&"android"===r.platform&&s.default.compareVersion(r.systemInfo.appVersion,"11.12.200")<0){var o=e.stationAddress?e.stationAddress:"",a=e.phoneNumber?"\n电话:".concat(e.phoneNumber):"",u=e.businessHours?" 营业时间:".concat(e.businessHours):"",l=c.getStorageSync("/bus/current-bus")||{};c.openLocation({latitude:parseFloat(e.latitude),longitude:parseFloat(e.longitude),name:e.stationName?e.stationName:l.departureStation,address:o+a+u})}else{var g=s.default.isValidStationInfo(e)&&encodeURIComponent(JSON.stringify(e)),p=s.default.isValidStationInfo(t)&&encodeURIComponent(JSON.stringify(t));c.navigateTo({url:"".concat(n.STATION_URL,"?departureStationInfo=").concat(g,"&arrivalStationInfo=").concat(p)})}},exports.goCustomServicePage=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{isCanShare:!0},o="";if(i.default.context.isMMP){var n=/imeituan:\/\//;o=n.test(e)?e:"imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(e)),c.openLink({url:o})}else o="/index/pages/h5/traffic/h5?weburl=".concat(encodeURIComponent(e)),o=t.isCanShare?o:"".concat(o,"&noshare=1"),c.navigateTo({url:o})},exports.openPageH5=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{isCanShare:!0},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a="";a=i.default.context.isMMP?"".concat(n.WEBVIEW_URL,"?webUrl=").concat(encodeURIComponent(e)):t.isCanShare?"/index/pages/h5/traffic/h5?weburl=".concat(encodeURIComponent(e)):"/index/pages/h5/traffic/h5?weburl=".concat(encodeURIComponent(e),"&noshare=1"),c.navigateTo({url:a,events:o})},exports.openH5StationPage=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o="".concat(n.WEBVIEW_URL,"?webUrl=").concat(encodeURIComponent(e));c.navigateTo({url:o,events:t})},exports.openPageH5V2=function(e){if(i.default.context.isMMP)c.openLink({url:"imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(e))});else{var t="/index/pages/h5/traffic/h5?weburl=".concat(encodeURIComponent(e));c.navigateTo({url:t})}});exports.jumpToNativeOrH5=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";e.startsWith("http")?u(e):c.navigateTo({url:e})};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/route.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/subscribeMessage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var i=e(require("../config/env")),r=require("../config/business"),t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});exports.default=function(e){var s=[],u=[r.SUB_TMPS.ORDER_STATE_TMP,r.SUB_TMPS.COUPON_GET_TMP];switch(e){case"piaoji":s=[].concat(u,[r.SUB_TMPS.COUPON_USE_TMP]);break;default:s=u}return new Promise((function(e,r){i.default.context.isMMP?r():t.requestSubscribeMessage({tmplIds:s,success:function(i){e(i)},fail:function(e){r(e)}})}))};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/subscribeMessage.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/common/utm-tags.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("./account"),e=require("../config/project"),r=require("../utils/tools"),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});function i(){this.storageKey="/bus/utm-tags",this.tags=o.getStorageSync(this.storageKey)||{}}i.prototype.getTags=function(){return this.tags},i.prototype.setTag=function(t,e){this.tags[t]=e,o.setStorageSync(this.storageKey,this.tags)},i.prototype._initUuid=function(){var e=this;return(0,t.getUUID)().then((function(t){return e.setTag("uuid",t),Promise.resolve()})).catch((function(){return Promise.reject()}))},i.prototype._initToken=function(){var e=this;return(0,t.getToken)().then((function(t){return t&&t.token&&e.setTag("token",t.token||""),Promise.resolve()})).catch((function(){return Promise.reject()}))},i.prototype._initUserId=function(){var e=this;return(0,t.getUserId)().then((function(t){return t&&t.userId&&e.setTag("userId",t.userId),Promise.resolve()})).catch((function(){return Promise.reject()}))},i.prototype.init=function(){this.setTag("coachSource",e.APP_SOURCE),this.setTag("platform",r.platform),this.setTag("utm_campaign",e.APP_NAME)};exports.default=new i;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/common/utm-tags.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/components/change-city-calendar/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request")),r={routes:function(e){return(0,t.default)("bus.routes",{data:e}).then((function(e){return e}))},cityList:function(e){return(0,t.default)("bus.cityList",{data:e}).then((function(e){return e}))}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/components/change-city-calendar/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/config/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={bus:{homePage:{pro:"/travel/coach/homePage",dev:"/travel/coach/homePage",attach:{}},list:{pro:"/travel/coach/schedules",dev:"/travel/coach/schedules",attach:{}},cityList:{pro:"/travel/coach/cityList",dev:"/travel/coach/cityList",attach:{}},suggest:{pro:"/travel/coach/suggest",dev:"/travel/coach/suggest",attach:{}},transferCityId:{pro:"/travel/coach/associateMtCityId",dev:"/travel/coach/associateMtCityId",attach:{}},orderDetail:{pro:"/travel/coach/orders/orderDetail",dev:"/travel/coach/orders/orderDetail"},scheduleVerify:{pro:"/travel/coach/scheduleVerify",dev:"/travel/coach/scheduleVerify",attach:{}},buy:{pro:"/travel/coach/buyPageInfo",dev:"/travel/coach/buyPageInfo",attach:{}},payOrder:{pro:"/travel/coach/pay",dev:"/travel/coach/pay"},passengers:{pro:"/travel/coach/passengers",dev:"/travel/coach/passengers",attach:{}},updatePassenger:{pro:"/travel/coach/updatePassenger",dev:"/travel/coach/updatePassenger",attach:{}},deletePassenger:{pro:"/travel/coach/deletePassenger",dev:"/travel/coach/deletePassenger",attach:{}},preRefund:{pro:"/travel/coach/orders/returnTicketCheck",dev:"/travel/coach/orders/returnTicketCheck",attach:{}},refundTicket:{pro:"/travel/coach/orders/returnTicketConfirm",dev:"/travel/coach/orders/returnTicketConfirm",attach:{}},rushTicket:{pro:"/travel/coach/orders/rushticket",dev:"/travel/coach/orders/rushticket",attach:{}},issueTicket:{pro:"/travel/coach/orders/rush/issueticket",dev:"/travel/coach/orders/rush/issueticket",attach:{}},cancelOrder:{pro:"/travel/coach/orders/cancelOrder",dev:"/travel/coach/orders/cancelOrder",attach:{}},cancelOrderCollect:{pro:"/travel/coach/orders/cancelWaitSubmit",dev:"/travel/coach/orders/cancelWaitSubmit",attach:{}},cancelOrderRetry:{pro:"/travel/coach/orders/cancelRetry",dev:"/travel/coach/orders/cancelRetry",attach:{}},orders:{pro:"/travel/coach/orders",dev:"/travel/coach/orders",attach:{}},routes:{pro:"/travel/coach/routes",dev:"/travel/coach/routes",attach:{}},xproduct:{pro:"/travel/coach/xproduct/match",dev:"/travel/coach/xproduct/match",attach:{}},getFreeTicket:{pro:"/travel/coach/free/order/list",dev:"/travel/coach/free/order/list",attach:{}},createTask:{pro:"/travel/coach/task/create",dev:"/travel/coach/task/create",attach:{}},getAssistProgress:{pro:"/travel/coach/assist/progress",dev:"/travel/coach/assist/progress",attach:{}},verifyAssist:{pro:"/travel/coach/assist/verify",dev:"/travel/coach/assist/verify",attach:{}},submitAssist:{pro:"/travel/coach/assist/submit",dev:"/travel/coach/assist/submit",attach:{}},distributeCoupon:{pro:"/travel/coach/activity/distribute",dev:"/travel/coach/activity/distribute",attach:{}},issueCoupon:{pro:"/travel/coach/issueCoupon",dev:"/travel/coach/issueCoupon",attach:{}},reserve:{pro:"/travel/coach/reserve",dev:"/travel/coach/reserve",attach:{}},getRefundList:{pro:"/travel/coach/orders/refundList",dev:"/travel/coach/orders/refundList",attach:{}},changeCheck:{pro:"/travel/coach/change/check",dev:"/travel/coach/change/check",attach:{}},changeSchedules:{pro:"/travel/coach/change/schedules",dev:"/travel/coach/change/schedules",attach:{}},changeFee:{pro:"/travel/coach/change/fee",dev:"/travel/coach/change/fee",attach:{}},createChangeOrder:{pro:"/travel/coach/change/create",dev:"/travel/coach/change/create",attach:{}},payChangeOrder:{pro:"/travel/coach/change/pay",dev:"/travel/coach/change/pay",attach:{}},coachCity2MtCity:{pro:"/travel/coach/coachCity2MtCity",dev:"/travel/coach/coachCity2MtCity",attach:{}}},apiTrain:{holiday:{pro:"/holiday",dev:"/holiday",attach:{}},recommendTrainInfo:{pro:"/train/queryTripForCoach",dev:"/train/queryTripForCoach",attach:{}}},apiFlight:{idCardScan:{pro:"/idcard/scan",dev:"/idcard/scan",attach:{}},queryActivity:{pro:"/homepage/activity/task/queryActivity",dev:"/homepage/activity/task/queryActivity",attach:{}},completeConfirm:{pro:"/homepage/activity/task/completeConfirm",dev:"/homepage/activity/task/completeConfirm",attach:{}},queryWXRewardList:{pro:"/homepage/activity/task/queryWXRewardList",dev:"/homepage/activity/task/queryWXRewardList",attach:{}}},apiHorizon:{testAB:{pro:"/abtest/v1/getHorizonStrategies",dev:"/abtest/v1/getHorizonStrategies",attach:{}}}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/config/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/config/business.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.XPRODUCT_TYPE=exports.XPRODUCT_CARD_STYLE=exports.TokenScene=exports.TRIP_HELPER_TYPE=exports.TRIP_HELPER_BTN_TYPE=exports.TAKE_BUS_TYPE=exports.SUB_TYPE=exports.SUB_TMPS=exports.SEARCH_TO=exports.SEARCH_MAX_LEN=exports.SEARCH_FROM=exports.RESERVE_STATUS=exports.RESERVE_PUSH_TYPE=exports.PRODUCT_TAB_ENTRANCE=exports.ORDER_DETAIL_PAGE_SOURCE=exports.LOCATION_MAP_EXPIRATION_PERIOD=exports.LOCATION_MAP_EXPIRATION=exports.LOCATION_MAP=exports.HOT_CITIES=exports.FROM_ORDER_DETAIL=exports.EPIDEMIC_RISK_LEVEL=exports.EPIDEMIC_POLICY_POP_HISTORY=exports.CITIES_EXPIRATION_PERIOD=exports.CITIES_EXPIRATION=exports.CANCEL_ORDER_TYPE=exports.BUD_STATUS_ARR=exports.ALL_CITIES=void 0;exports.SUB_TMPS={ORDER_STATE_TMP:"28dFHYoxp9GenuZlb4bY3eerRT_L0CQ6p2J_Tn_nP6U",COUPON_GET_TMP:"dWFKbxrl2oUbCjCEfgRTu0020LsidSGXREpfxd9eNDY",COUPON_USE_TMP:"lHrUXK77uQaMthuJHWPcMAk6hXW3kO5pkNUw8g93gVw",FREE_DRAW_TMP:"2AjSbb6H5j2u68UbDH19TTwoZyrM3gy3CN8PEYWPqlE"},exports.SUB_TYPE={PIAO_JI:"piaoji"},exports.XPRODUCT_TYPE={DISCOUNT:45,INSURANCE:46,FREE:47},exports.ORDER_DETAIL_PAGE_SOURCE="mini-page",exports.FROM_ORDER_DETAIL="back_from_order_detail",exports.SEARCH_FROM="/bus/search-from-history",exports.SEARCH_TO="/bus/search-to-history",exports.SEARCH_MAX_LEN=6,exports.HOT_CITIES="/bus/hot-cities",exports.ALL_CITIES="/bus/all-cities",exports.CITIES_EXPIRATION="/bus/cities-expiration",exports.CITIES_EXPIRATION_PERIOD=864e5,exports.LOCATION_MAP="/bus/city-location-map",exports.LOCATION_MAP_EXPIRATION="/bus/city-location-map-expiration",exports.LOCATION_MAP_EXPIRATION_PERIOD=864e5,exports.BUD_STATUS_ARR=["未开售","可购买","售完","停售","已发车","停运"],exports.RESERVE_PUSH_TYPE={ROUTE_RESERVE:1,TICKET_RESERVE:2,SALE_RESERVE:3},exports.RESERVE_STATUS={HIDE_RESERVE:0,SHOW_RESERVE:1,RESERVED:2},exports.TokenScene={CITY_PAGE_LOCATION_AUTO:"dd-14a39eaad715cc75",CITY_PAGE_LOCATION_NOT_AUTO:"dd-b27aea2e4d69b7da",LIST_PAGE_GET_LOCAL_CITY:"dd-29a7e251d6791285",LIST_PAGE_SELECT_CITY:"dd-095bb5687d178bf8",LIST_PAGE_GET_CITY_INFO:"dd-962a6212f9b3b87b",LIST_PAGE_GET_LAT_LNG:"dd-07a758ca4bb3b5f2",BUY_PAGE_GET_LOCAL_CITY:"dd-b5ba70a36f21ab31",BUY_PAGE_CHOOSE_IMAGE:"dd-ae3150c95a6654cf",PASSENGER_PAGE_CHOOSE_IMAGE:"dd-db01f7682f46a1b9",ORDER_DETAIL_GET_CITY_INFO:"dd-519fca703399754a"},exports.TAKE_BUS_TYPE={IDENTITY_CARD:1,PAPER_TICKET:2,E_TICKET:3},exports.CANCEL_ORDER_TYPE={CANCEL_NO:0,CANCEL_TO_PAY:1,CANCEL_COLLECT:2,CANCEL_RETRY:3},exports.XPRODUCT_CARD_STYLE={CONTAINER_HEIGHT:232,DESC_ITEM_HEIGHT:46},exports.EPIDEMIC_POLICY_POP_HISTORY={LIST_PAGE:"ListPageEpidemicPolicyPopHistory",ORDER_DETAIL_PAGE:"OrderPageEpidemicPolicyPopHistory"},exports.EPIDEMIC_RISK_LEVEL={2:"部分地区高风险",3:"部分地区中、高风险",5:"部分地区中风险",6:"全部低风险"},exports.TRIP_HELPER_TYPE={RETURN_TICKET:"1",RETURN_MONEY:"2",ISSUE_TICKET:"3",EPIDEMIC_POLICY:"4"},exports.TRIP_HELPER_BTN_TYPE={URGE_RETURN_TICKET:"1",URGE_RETURN_TICKET_DISABLE:"2",REFUND_MONEY_DETAIL:"3",NO_BTN:"4",URGE_ISSUE_TICKET:"5",URGE_ISSUE_TICKET_DISABLE:"6",EPIDEMIC_POLICY_BTN:"7"},exports.PRODUCT_TAB_ENTRANCE={ENTRANCE_NORMAL:0,ENTRANCE_A:1,ENTRANCE_B:2};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/config/business.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/config/env.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});function a(){var a="production";if("undefined"!=typeof mmp)a="production";else{var i=t.getStorageSync("$apiPoxyInfo$");a=i&&i.env||"production"}return a}var i={get env(){return a()},get isProd(){return"production"===a()},get tthVersion(){return"".trim()},isMMP:"undefined"!=typeof mmp};exports.default={bus:{production:{base:"https://i.meituan.com",forworad:"https://i.meituan.com"},staging:{base:"http://test.i.meituan.com",forworad:"http://test.i.meituan.com"},test:{base:"http://coach.train.test.sankuai.com",forworad:"http://coach.train.test.sankuai.com"}},apiHorizon:{production:{base:"http://apimobile.meituan.com",forworad:"http://apimobile.meituan.com"},staging:{base:"http://apimobile.meituan.com",forworad:"http://apimobile.meituan.com"},test:{base:"http://apimobile.meituan.com",forworad:"http://apimobile.meituan.com"}},apiTrain:{production:{base:"https://apitrain.meituan.com",forworad:"https://apitrain.meituan.com"},staging:{base:"https://test.i.meituan.com/uts/train",forworad:"https://test.i.meituan.com/uts/train"},test:{base:"http://api.train.test.meituan.com",forworad:"http://api.train.test.meituan.com"}},apiFlight:{production:{base:"https://api-flight.meituan.com",forworad:"https://api-flight.meituan.com"},staging:{base:"https://apiall.hotel.st.sankuai.com",forworad:"https://apiall.hotel.st.sankuai.com"},test:{base:"http://apiall.hotel.test.sankuai.com",forworad:"http://apiall.hotel.test.sankuai.com"}},getEnv:a,context:i};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/config/env.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/config/project.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.WEBVIEW_URL=exports.TRAIN_PAGE_PATH=exports.TRAIN_LIST_PAGE_URL=exports.STATION_URL=exports.REFUND_TICKET_PROCESS=exports.Prize_Draw_Activity=exports.PASSENGER_URL=exports.PASSENGER_TYPE=exports.ORDER_DETAIL_URL=exports.MP_PAGE_PATH=exports.MEITUAN_PAGE_URL=exports.MAP_URL=exports.LIST_URL=exports.INDEX_URL=exports.HOME_PAGE_URL=exports.GRAB_TICKET_APP_ID=exports.FREE_TICKET_ACTIVITY=exports.ENV_VERSION=exports.Cash_Voucher_PLAY_ID=exports.Cash_Voucher_ACTIVITY_URL=exports.Cash_Voucher_ACTIVITY_ID=exports.CITY_URL=exports.CALENDAR_URL=exports.BUY_URL=exports.Agreement_URL=exports.APP_SOURCE=exports.APP_NAME=exports.APP_ID=void 0;var t=e(require("./env.js"));exports.APP_NAME=t.default.context.isMMP?"bus_miniprogram_mmp":"group_wxapp",exports.APP_SOURCE=t.default.context.isMMP?"meituan@mmp":"miniprogram@wap",exports.GRAB_TICKET_APP_ID="wx55e6589ec3a23497",exports.ENV_VERSION="release",exports.APP_ID="gh_870576f3c6f9",exports.PASSENGER_TYPE={ADULT:"1",KID:"2"};var r=function(){var e={};return t.default.context.isMMP?(e.train_page_path="/train/pages",e.mp_page_path="/train/mp-pages",e.index_rul="/pages/index/index",e.list_url="/pages/list/index",e.city_url="/pages/city/index",e.calendar_url="/pages/calendar/index",e.buy_url="/pages/buy/index",e.passenger_url="/pages/passenger/index",e.order_detail_url="/pages/order-detail/index",e.webview_url="/pages/webview/index",e.free_ticket_activity="/pages/free-ticket-activity/index",e.station_url="/pages/station/index",e.cash_voucher_activity="/pages/cash-voucher-activity/index",e.home_page_url="imeituan://www.meituan.com/traffic/homepage?type=5&default=4",e.meituan_page_url="imeituan://www.meituan.com",e.refund_list="/pages/refund-list/index",e.train_list_page_url="imeituan://www.meituan.com/traffic/mrn?&mrn_component=TrainList&mrn_biz=train&mrn_entry=TrainList"):(e.train_page_path="/train/pages",e.mp_page_path="/train/mp-pages",e.index_rul="/bus-miniprogram/pages/index/index",e.list_url="/bus-miniprogram/pages/list/index",e.city_url="/bus-miniprogram/pages/city/index",e.calendar_url="/bus-miniprogram/pages/calendar/index",e.buy_url="/bus-miniprogram/pages/buy/index",e.passenger_url="/bus-miniprogram/pages/passenger/index",e.order_detail_url="/bus-miniprogram/pages/order-detail/index",e.free_ticket_activity="/bus-miniprogram/pages/free-ticket-activity/index",e.station_url="/bus-miniprogram/pages/station/index",e.cash_voucher_activity="/bus-miniprogram/pages/cash-voucher-activity/index",e.home_page_url="/traffic-home/pages/index/index?default=3",e.meituan_page_url="/index/pages/mt/mt",e.refund_list="/bus-miniprogram/pages/refund-list/index",e.webview_url="/bus-miniprogram/pages/webview/index",e.train_list_page_url="/train/pages/list/index"),e}(),i=(exports.TRAIN_PAGE_PATH=r.train_page_path,exports.MP_PAGE_PATH=r.mp_page_path,exports.INDEX_URL=r.index_rul,exports.LIST_URL=r.list_url,exports.CITY_URL=r.city_url,exports.CALENDAR_URL=r.calendar_url,exports.BUY_URL=r.buy_url,exports.PASSENGER_URL=r.passenger_url,exports.ORDER_DETAIL_URL=r.order_detail_url,exports.WEBVIEW_URL=r.webview_url,exports.FREE_TICKET_ACTIVITY=r.free_ticket_activity,exports.STATION_URL=r.station_url,function(){var e={AGREEMENT_URL:"https://rules-center.meituan.com/m/detail/guize/634?activeRule=1"};switch(t.default.context.env){case"production":e.MAP_URL="https://i.meituan.com/awp/h5/bus/station-map/index.html",e.prizeDrawActivity="https://i.meituan.com/awp/hfe/block/f086643e04be/133260/index.html",e.activityId=116,e.playId=190;break;case"staging":e.MAP_URL="http://awp.hfe.st.meituan.com/h5/bus/station-map/index.html",e.prizeDrawActivity="https://i.meituan.com/awp/hfe/block/f086643e04be/133260/index.html",e.activityId=116,e.playId=190;break;case"test":e.MAP_URL="http://awp.hfe.st.meituan.com/h5/bus/station-map/index.html",e.prizeDrawActivity="https://i.meituan.com/awp/hfe/block/f086643e04be/133260/index.html",e.activityId=130,e.playId=533}return e}());exports.MAP_URL=i.MAP_URL,exports.Cash_Voucher_ACTIVITY_ID=i.activityId,exports.Cash_Voucher_PLAY_ID=i.playId,exports.Cash_Voucher_ACTIVITY_URL=r.cash_voucher_activity,exports.Prize_Draw_Activity=i.prizeDrawActivity,exports.HOME_PAGE_URL=r.home_page_url,exports.MEITUAN_PAGE_URL=r.meituan_page_url,exports.REFUND_TICKET_PROCESS=r.refund_list,exports.Agreement_URL=i.AGREEMENT_URL,exports.TRAIN_LIST_PAGE_URL=r.train_list_page_url;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/config/project.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/npm/@mtfe/fake-account-sdk/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=(getApp()||{}).accountSDK;exports.default=e;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/npm/@mtfe/fake-account-sdk/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/npm/common-utils/dist/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof");!function(t,n){if("object"===("undefined"==typeof exports?"undefined":e(exports))&&"object"===("undefined"==typeof module?"undefined":e(module)))module.exports=n();else if("function"==typeof define&&define.amd)define([],n);else{var r=n();for(var i in r)("object"===("undefined"==typeof exports?"undefined":e(exports))?exports:void 0)[i]=r[i]}}(0,(function(){return function(e){var t={};function n(r){if(t[r])return t[r].exports;var i=t[r]={i:r,l:!1,exports:{}};return e[r].call(i.exports,i,i.exports,n),i.l=!0,i.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{configurable:!1,enumerable:!0,get:r})},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=20)}({20:function(e){var t={getFullUrl:function(e){var t=document.createElement("div");return t.innerHTML="<a></a>",t.firstChild.href=e,t.innerHTML=t.innerHTML,t.firstChild.href},getApiFullUrl:function(e,t){return 0===e.indexOf("//")||0===e.indexOf("https://")||0===e.indexOf("http://")?e:t+e},addSlashToUrl:function(e){var t=void 0;return e.match(".html")?t=e:e.indexOf("?")>=0?t=(t=e.replace(/\?/,"/?")).replace(/\/\/\?/,"/?"):e.match("/$")||(t=e+"/"),t},getParameterByName:function(e){var t=e;t=t.replace(/[\[]/,"\\[").replace(/[\]]/,"\\]");var n=new RegExp("[\\?&]"+t+"=([^&#]*)","i").exec(location.search);return null===n?"":decodeURIComponent(n[1].replace(/\+/g," "))},identityCodeValid:function(e){var t=!0;if(e&&/(^\d{15}$)|(^\d{17}([0-9]|X)$)/i.test(e))if({11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外 "}[e.substr(0,2)])if(/^(18|19|20)\d{2}$/.test(e.substr(6,4)))if(/^(0[1-9]|1[0-2])((0[1-9])|((1|2)[0-9])|30|31)$/.test(e.substr(10,4))){if(18===e.length){for(var n=e.split(""),r=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],i=0,o=0;o<17;o++)i+=n[o]*r[o];[1,0,"X",9,8,7,6,5,4,3,2][i%11].toString()!==n[17]&&(t=!1)}}else t=!1;else t=!1;else t=!1;else t=!1;return t},hiddenIdentityCode:function(e){return e.replace(/(\d{4})\d{11}(\d{3}|\d{2}X)/i,"$1***********$2")},fullUrl:function(e){var n=t.getFullUrl(e),r=-1===n.indexOf("?")?"?":"&";return n+=r+t.getUrlParams()},test:function(e,n){return"personId"===n?t.identityCodeValid(e):{personId:"",phone:/^0?(13|15|17|18|14)[0-9]{9}$/,chinese:/^([\u4E00-\u9FA5])+$/,email:/^(\w)+(\.\w+)*@(\w)+((\.\w+)+)$/,password:/((?=.*[0-9])(?=.*[A-z]))|((?=.*[A-z])(?=.*[^A-z0-9]))|((?=.*[0-9])(?=.*[^A-z0-9]))^.{6,20}$/}[n].test(e)},appContainerNum:function(){var e=-1,t=navigator&&navigator.userAgent||"";return(/iMeituan/.test(t)||/meituan/.test(t))&&(e=0),(/iDianping/.test(t)||/dianping/.test(t))&&(e=12),e},compareVersion:function(e,t){for(var n=e.split("."),r=t.split("."),i=void 0,o=void 0,a=0,u=0,d=Math.max(n.length,r.length);u<d;u++){if((i=parseInt(n[u])||0)>(o=parseInt(r[u])||0)){a=1;break}if(i<o){a=-1;break}}return a},getMobileSystem:function(){var e="",t=navigator.userAgent||"";return t.match(/iPhone|iPad/i)?e="ios":t.match(/Android/i)&&(e="android"),e},initValue:function(e,t){return void 0===e?t:e},getCookie:function(e){var t=("; "+document.cookie).split("; "+e+"=");return 2===t.length?t.pop().split(";").shift():null},getUrlParams:function(){var e=[],n=t.getParameterByName("pageSource")||t.getParameterByName("ship_entry");return n&&e.push("pageSource="+n),["ship_entry"].forEach((function(n){var r=t.getParameterByName(n);r&&e.push(n+"="+r)})),e.join("&")}};e.exports=t}})}));
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/npm/common-utils/dist/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/buy-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request")),r=require("../../common/pay"),u={getData:function(e){return(0,t.default)("bus.buy",{data:e}).then((function(e){return e}))},passenger:function(e){return(0,t.default)("bus.passengers",{data:e}).then((function(e){return e}))},orders:function(e){return(0,t.default)("bus.orders",{data:Object.assign(e,(0,r.getWeixinParam)()),query:(0,r.getWeixinParam)(),method:"POST",ignoreBusinessError:!0,extractData:!1,showLoading:!0,timeout:1e4}).then((function(e){return e}))},issueCoupon:function(e){return(0,t.default)("bus.issueCoupon",{data:e,method:"POST"}).then((function(e){return e}))}};exports.default=u;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/buy-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/js/guardian-info.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r,e=require("../../../../@babel/runtime/helpers/defineProperty"),i=a(require("../../../utils/util")),t=null;exports.default={frontValidate:function(a,r){var e=!1;return"guardianName"===a?r&&i.default.verifyPassengerName(r)||(e=!0):(!r||r.length<18||!i.default.test(r,"personId"))&&(e=!0),e},guardianInputHandler:function(a){var i=this;clearTimeout(t);var d=a.detail,u=d.detail,n=d.target,s=u.value.replace(/\s+/g,""),l=n.dataset.keyname;r="guardian."+l;var o="guardianName"===l?s:this.getIdNumber(s);this.setData(e({},r,o),(function(){t=setTimeout((function(){var a=i.frontValidate(l,u.value),r=i.data.guardian,d=r.isErrName,n=void 0===d||d,s=r.isErrCard,o=void 0===s||s;i.setData(e(e({},"guardian.isErrMsg",0),"guardianInfoModal.rightBtnDisabled",a||n||o)),clearTimeout(t)}),200)}))},guardianFocusHandler:function(a){var r=a.detail.target.dataset.keyname,i="guardian."+("guardianName"===r?"isFocusName":"isFocusCard"),t="guardian."+("guardianName"===r?"isErrName":"isErrCard");this.setData(e(e({},i,!0),t,!1))},guardianBlurHandler:function(a){var r=a.detail,i=r.detail,t=r.target.dataset.keyname,d="guardian."+("guardianName"===t?"isFocusName":"isFocusCard"),u="guardian."+("guardianName"===t?"isErrName":"isErrCard"),n=i.value.replace(/\s+/g,""),s=this.frontValidate(t,n),l=this.data.guardian,o=l.isErrName,g=void 0===o||o,m=l.isErrCard,f=void 0===m||m;this.setData(e(e(e({},d,!1),u,s),"guardianInfoModal.rightBtnDisabled",s||g||f))},guardianClearIdNumber:function(){var a=this.data.guardian;a.guardianCardNo="",a.isErrCard=!0,this.setData(e({guardian:a},"guardianInfoModal.rightBtnDisabled",!0))}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/js/guardian-info.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/js/passenger-new.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t,s=require("../../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../../utils/util")),i=e(require("../../../common/request/upload")),n=require("../../../config/business"),r=e(require("../../../common/lx")),d=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});exports.default={inputHandler:function(e){var a=e.detail,i=a.detail,n=a.target,r=i.value.replace(/\s+/g,""),d=n.dataset,o=d.index,c=d.keyname;t="selectedPassengerList["+o+"]."+c;var l="passengerName"===c?r:this.getIdNumber(r);this.setData(s({},t,l))},focusHandler:function(e){var t=e.detail.target.dataset,a=t.index,i=t.keyname,n="selectedPassengerList["+a+"]."+("passengerName"===i?"isFocusName":"isFocusCard"),r="selectedPassengerList["+a+"]."+("passengerName"===i?"isErrName":"isErrCard");this.setData(s(s({},n,!0),r,!1))},validate:function(e){var t=this,i=e.detail.target.dataset,n=i.index,o=i.keyname,c="selectedPassengerList["+n+"]."+("passengerName"===o?"isFocusName":"isFocusCard"),l="selectedPassengerList["+n+"]."+("passengerName"===o?"isErrName":"isErrCard"),u=this.data.selectedPassengerList[n][o],g=!1;"passengerName"===o?u&&a.default.verifyPassengerName(u)||(g=!0):((!(u=u.replace(/\s+/g,""))||u.length<18||!a.default.test(u,"personId"))&&(g=!0),this.isRepeatIdNumber()&&(g=!0,d.showToast({title:"已存在该乘客信息",icon:"none",duration:2500}))),g||r.default.trafficModuleView("b_traffic_kj41wbdh_mv",{index:n+1,type:"passengerName"===o?0:1}),this.setData(s(s(s({},c,!1),l,g),l+"Copy",g),(function(){t.getPrice()}))},autoCorrection:function(e){var t=this,i=e.detail,n=i.detail,r=i.target.dataset,d=r.index,o=r.keyname,c=n.value;c="passengerName"===o?a.default.autoCorrectPassengerName(c):a.default.autoCorrectPassengerNumber(c),this.setData(s({},"selectedPassengerList["+d+"]."+o,c),(function(){t.validate(e)}))},blurHandler:function(e){this.autoCorrection(e)},addNewPassenger:function(){var e=this.data.selectedPassengerList;e.every((function(e){return a.default.validatePassenger(e)}))?e.length>=this.data.maxBuyLimit?d.showToast({title:"每笔订单限".concat(this.data.maxBuyLimit,"人"),icon:"none",duration:2e3}):(e.push({passengerName:"",idNumber:"",isShowDelete:!1,isFocusCard:!1,isFocusName:!1,contactPassenger:!0}),e.length>1&&e.map((function(e){return Object.assign(e,{canFold:a.default.validatePassenger(e),isShowDelete:!0})})),this.setData({scrollTop:75*e.length-30}),this.changePassengers(e,!1)):d.showToast({title:"请先填写乘车人信息",icon:"none",duration:2e3})},unfoldPassengerInfoForm:function(e){var t=this.data.selectedPassengerList;t[e.detail.index].canFold=!1,this.changePassengers(t,!1)},showDeleteModal:function(e){var t=e.detail.index;this.setData({deleteIndex:t}),this.deleteNewPassenger()},takePhoto:function(e){var t=e.detail.index,r=this;d.chooseImage({count:1,sourceType:["camera"],_mt:{sceneToken:n.TokenScene.BUY_PAGE_CHOOSE_IMAGE},success:function(e){d.showLoading({title:""}),a.default.compress("buy-canvas",e.tempFilePaths[0],800,.5,r).then((function(e){return(0,i.default)("apiFlight.idCardScan",{filePath:e}).then((function(e){var a=e&&e.data;a&&a.name&&a.idCardNo?r.setData(s(s(s(s(s(s(s(s({},"selectedPassengerList["+t+"].passengerName",a.name),"selectedPassengerList["+t+"].isFocusName",!0),"selectedPassengerList["+t+"].isErrName",!1),"selectedPassengerList["+t+"].isErrNameCopy",!1),"selectedPassengerList["+t+"].idNumber",r.getIdNumber(a.idCardNo)),"selectedPassengerList["+t+"].isFocusCard",!0),"selectedPassengerList["+t+"].isErrCard",!1),"selectedPassengerList["+t+"].isErrCardCopy",!1),(function(){r.getPrice()})):d.hideLoading({complete:function(){d.showToast({title:"识别失败，请填写正确的乘车人信息",icon:"none"})}}),d.hideLoading()})).catch((function(){d.hideLoading({complete:function(){d.showToast({title:"请求失败，请稍后重试",icon:"none"})}})}))})).catch((function(){d.hideLoading({complete:function(){d.showToast({title:"图片不支持",icon:"none"})}})}))}})},deleteNewPassenger:function(){var e=this.data.selectedPassengerList;e.splice(this.data.deleteIndex,1),1===e.length&&(e[0].isShowDelete=!1),this.changePassengers(e,!1)},clearPassengerName:function(e){var t=this,s=e.detail.index,a=this.data.selectedPassengerList;a[s].passengerName="",a[s].isErrName=!0,a[s].isErrNameCopy=!0,this.setData({selectedPassengerList:a},(function(){t.getPrice()}))},clearIdNumber:function(e){var t=this,s=e.detail.index,a=this.data.selectedPassengerList;a[s].idNumber="",a[s].isErrCard=!0,a[s].isErrCardCopy=!0,this.setData({selectedPassengerList:a},(function(){t.getPrice()}))}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/js/passenger-new.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/js/passenger-old.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var s,t=require("../../../../@babel/runtime/helpers/defineProperty"),i=require("../../../common/route"),a=e(require("../../../common/lx")),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),r=[];exports.default={selectNamePassenger:function(e){var i=e.detail.passenger;if(a.default.trafficModuleClick("b_traffic_83nwsy5f_mc",{status:i.isChecked?0:1}),this.data.selectedPassengerList&&this.data.selectedPassengerList.length>=this.data.maxBuyLimit&&!i.isChecked)n.showToast({title:"每笔订单限".concat(this.data.maxBuyLimit,"人"),icon:"none",duration:2e3});else{var r=this.data.AllPassengerList.findIndex((function(e){return e.id===i.id}));s="AllPassengerList["+r+"].isChecked",this.setData(t({},s,!i.isChecked));var d=this.data.selectedPassengerList;i.isChecked?d.splice(d.findIndex((function(e){return e.id===i.id})),1):d.unshift(i),this.changePassengers(d)}},clickPassengerInfoArea:function(e){this.data.isDeletePassengerIndex>-1?this.setData({isDeletePassengerIndex:-1}):this.goPassengerPage(e)},deleteBeforePassenger:function(e){this.data.isDeletePassengerIndex>-1?this.setData({isDeletePassengerIndex:-1}):this.setData({isDeletePassengerIndex:e.detail.index})},deletePassenger:function(e){var i=e.detail.passenger,a=this.data.AllPassengerList.findIndex((function(e){return e.id===i.id}));s="AllPassengerList["+a+"].isChecked",this.setData(t(t({},s,!1),"isDeletePassengerIndex",-1));var n=this.data.selectedPassengerList;i.isChecked?n.splice(n.findIndex((function(e){return e.id===i.id})),1):n.unshift(i),this.changePassengers(n)},showPassengerList:function(){this.setData({localAllPassenger:this.data.AllPassengerList.map((function(e){return Object.assign({},e)}))}),r=JSON.parse(JSON.stringify(this.data.selectedPassengerList))},selectListPassenger:function(e){var i=e.detail.passenger;if(r&&r.length>=this.data.maxBuyLimit&&!i.isChecked)n.showToast({title:"每笔订单限".concat(this.data.maxBuyLimit,"人"),icon:"none",duration:2e3});else{var a=this.data.localAllPassenger.findIndex((function(e){return e.id===i.id}));s="localAllPassenger["+a+"].isChecked",this.setData(t({},s,!i.isChecked)),i.isChecked?r.splice(r.findIndex((function(e){return e.id===i.id})),1):r.unshift(i)}},addPassenger:function(){this.setData({AllPassengerList:this.data.localAllPassenger.map((function(e){return Object.assign({},e)}))}),this.changePassengers(r,!0)},goPassengerPage:function(e){var s=this,t=e.detail,a=t.type,n=t.passenger;(0,i.goPassengerPage)(a,n,{buyPageFrom:function(e){s.setData({pageFrom:e})}})}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/js/passenger-old.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/js/price.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=t(require("../../../utils/util"));exports.default={updateValidatePassengerNum:function(){var t=this.data.selectedPassengerList.filter((function(t){return!1===t.isErrNameCopy&&!1===t.isErrCardCopy||t.isChecked&&t.id})).length;this.setData({validatePassengerNum:t})},getPrice:function(){this.updateValidatePassengerNum(),this.initVoucherData(!1),this.getOriginalPrice(),this.getPreferentialPrice(),this.getTotalPrice(),this.getSinglePrice()},getTicketPrice:function(){var t=Number(this.data.currentBus.ticketPrice)*this.data.validatePassengerNum;return this.setData({ticketPrice:t}),t},getOriginalPrice:function(){var t=this,e=0,a=0;this.data.currentXproduct&&Array.isArray(this.data.currentXproduct)&&(e=this.data.currentXproduct.reduce((function(e,a){var i=a.issueType?1:t.data.validatePassengerNum;return e+parseFloat(a.price)*i}),0)),this.data.currentBus.productList&&Array.isArray(this.data.currentBus.productList)&&(a=this.data.currentBus.productList.reduce((function(e,a){var i=a.issueType?1:t.data.validatePassengerNum;return e+parseFloat(a.productPrice)*i}),0));var i=Number(this.data.defaultInsurance&&this.data.defaultInsurance.checked&&this.data.defaultInsurance.price||0)*this.data.validatePassengerNum,r=(Number(this.data.currentBus.ticketPrice)+Number(this.data.currentBus.serviceFee))*this.data.validatePassengerNum+a+e+i;return this.setData({originalPrice:r}),r},getPreferentialPrice:function(){var t=0;this.data.activeInfo&&this.data.activeInfo.selected&&1===this.data.activeInfo.discountType?t=this.data.activeInfo.activePrice:this.data.activeInfo&&this.data.activeInfo.selected&&3===this.data.activeInfo.discountType&&(t=this.data.activeInfo.activePrice*this.data.validatePassengerNum),this.setData({preferentialPrice:t})},getTotalPrice:function(){var t=this.data.originalPrice-this.data.preferentialPrice;this.setData({totalPrice:t>0?e.default.strip(t):0})},getSinglePrice:function(){var t=Number(this.data.currentBus.ticketPrice)+Number(this.data.currentBus.serviceFee);this.setData({singlePrice:t>0?e.default.strip(t):0})}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/js/price.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/buy/order-err-codes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={REPEAT_ORDER:700,PASSENGER_UNDER_12:801,NEED_AUTHORIZARION:802,NEED_GUARDIAN_INFO:803,GUARDIAN_INFO_INVALIDE:804,GUARDIAN_UNDER_18:805,LATE_FOR_DEPARTURE:108,IDENTITY_ERROR:600};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/buy/order-err-codes.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/calendar/calendar-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=e(require("../../common/request/request")),t={holiday:function(e){return(0,r.default)("apiTrain.holiday",{data:e}).then((function(e){return e}))}};exports.default=t;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/calendar/calendar-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/city/city-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request")),r={suggest:function(e){return(0,t.default)("bus.suggest",{data:e}).then((function(e){return e}))},cityList:function(e){return(0,t.default)("bus.cityList",{data:e}).then((function(e){return e}))},transferCityId:function(e){return(0,t.default)("bus.transferCityId",{data:e,ignoreBusinessError:!0}).then((function(e){return e}))}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/city/city-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/city/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.initAllList=function(){return Array(2).fill({initial:" ",cityList:Array(4).fill({cityName:" "})})},exports.initHistoryList=function(){return Array(6).fill({city:{cityName:" ",cityCode:" "},displayName:" ",station:{stationName:"",stationCode:" "}})},exports.initHotList=function(){return t(Array(15)).map((function(t,i){return{cityName:" ",cityCode:i}}))};var t=require("../../../@babel/runtime/helpers/toConsumableArray");
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/city/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/list/components/list-no-data/compatible-wx-mmp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var a=e(require("../../../../config/env")),s=require("../../../../config/business");exports.default={generateTip:function(e,a){var s="string"==typeof e?e.replaceAll("\n","<br>"):"";for(var t in a)if(a.hasOwnProperty(t)){var r='<span style="color: '.concat(a[t].color,";font-family: ").concat(a[t].fontFamily,";font-weight: ").concat(a[t].fontWeight,';">').concat(a[t].value,"</span>");s=s.replace(t,r)}return s},initNoDataTip:function(){var e=this.data.sceneNote||{keyWordMap:{},note:"服务异常，请刷新页面重试",reserveStatus:0,sceneType:-2},a=e.sceneType,s=e.note,t=e.reserveStatus,r=e.keyWordMap,i=this.generateTip(s,r),n=(i.match(/<br>/g)||[]).length+1;switch(a){case-999:case-2:this.setData({hasMarginTop:n<3,hasRouteReserve:!1,hasSaleRemind:!1,hasRefresh:!0,noDataTips:i});break;case 3:this.showRouteReserve(t,i);break;case 5:this.showSaleRemind(t,i);break;case 1:case 2:case 4:default:this.setData({hasMarginTop:n<3,hasRouteReserve:!1,hasSaleRemind:!1,hasRefresh:!1,noDataTips:i})}},showRouteReserve:function(e,t){switch(e){case s.RESERVE_STATUS.SHOW_RESERVE:this.setData({hasRouteReserve:a.default.context.isMMP,hasSaleRemind:!1,hasRefresh:!1,noDataTips:t,reserveText:"开通后提醒我"});break;case s.RESERVE_STATUS.RESERVED:this.setData({hasRouteReserve:a.default.context.isMMP,hasSaleRemind:!1,hasRefresh:!1,noDataTips:t,reserveText:"您已预约开通提醒"})}},showSaleRemind:function(e,t){switch(e){case s.RESERVE_STATUS.SHOW_RESERVE:this.setData({hasSaleRemind:a.default.context.isMMP,hasRouteReserve:!1,hasRefresh:!1,noDataTips:t,reserveText:"开售提醒我"});break;case s.RESERVE_STATUS.RESERVED:this.setData({hasSaleRemind:a.default.context.isMMP,hasRouteReserve:!1,hasRefresh:!1,noDataTips:t,reserveText:"已预约开售提醒"})}}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/list/components/list-no-data/compatible-wx-mmp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/list/js/compatible-wx-mmp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../config/env")),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});exports.default={backToPage:function(){if(a.default.context.isMMP){var e=r.getStorageSync("/traffic/bus/current-search");r.navigateBackNative({extraData:t(t({},e),{},{startDate:this.data.startDate||""})})}else r.navigateBack()}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/list/js/compatible-wx-mmp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/list/js/filter-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={name:"筛选",data:[{name:"出发车站",selected:!1,type:"departureStation",list:[]},{name:"到达车站",selected:!1,type:"arrivalStation",list:[]},{name:"发车时段",selected:!1,type:"startTime",list:[{label:"凌晨 00:00 - 06:00",selected:!1,mix:0,max:21600},{label:"上午 06:00 - 12:00",selected:!1,mix:21600,max:43200},{label:"下午 12:00 - 18:00",selected:!1,mix:43200,max:64800},{label:"晚上 18:00 - 24:00",selected:!1,mix:64800,max:86400}]}]};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/list/js/filter-config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/list/js/sort.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),i=t(require("../../../config/env")),r=t(require("../../../common/lx")),s={type:"BOTTOM-LOGO"},a={type:"TICKET-RESERVE"};exports.default={scheduleFoldChanged:function(t){var e=this;this.setData({isScheduleFold:t&&t.detail},(function(){e.sortBusList(e.data.busData)}))},sortBusList:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],i=this.isNeedFilter(),r=i.departureStationList,a=i.arrivalStationList,n=i.startTimeList,l=e&&Array.isArray(e)&&e.filter((function(t){return"NORMAL"===t.type}))||[];if(l&&l.length){var u=[];if(r.length||a.length||n.length||this.data.bottomBarData[2].selected){var o=this.filterByCondition(l,r,a,n),d=o.filterBusData,h=void 0===d?[]:d,f=o.unFilterBusList,c=void 0===f?[]:f,p=h.sort(this.sortList),y=c.sort(this.sortList);u=this.assemblyListByRule1(p,y)}else u=this.assemblyListByRule2(l.sort(this.sortList));u.length>0&&u.push(s),this.setData({busList:u},(function(){t.setData({view:"MAIN"})}))}else this.setData({busList:[]},(function(){t.setData({view:"NOTHING"})}))},isNeedFilter:function(){var t=this.data.filterData.data||[],e=[],i=[],r=[];return t[0]&&t[0].list&&Array.isArray(t[0].list)&&(e=t[0].list.filter((function(t){return t.selected})).map((function(t){return t.label}))),t[1]&&t[1].list&&Array.isArray(t[1].list)&&(i=t[1].list.filter((function(t){return t.selected})).map((function(t){return t.label}))),t[2]&&t[2].list&&Array.isArray(t[2].list)&&(r=t[2].list.filter((function(t){return t.selected}))),{departureStationList:e,arrivalStationList:i,startTimeList:r}},assemblyListByRule1:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],s=t.filter((function(t){return 2===t.displayStatus})),n=e.filter((function(t){return 2===t.displayStatus})),l=[];if(0===s.length&&0!==n.length){var u=[{type:"FILTER-AND-RECOMMEND",tips:this.data.isFromChangeSchedule?"以下为您推荐其他出发时间段的可改签车次":"以下为您推荐其他车站/出发时间段的车次"}];l=u.concat(n)}if(0!==s.length)if(this.data.showTicketReserve&&i.default.context.isMMP&&(r.default.trafficModuleView("b_traffic_ucamhicf_mv"),s.length>5?s.splice(5,0,a):s.push(a)),this.data.isFromChangeSchedule&&s.unshift({type:"FILTER-AND-RECOMMEND",tips:"以下为可选择改签的车次"}),0===n.length)l=s;else{var o=[{type:"FILTER-AND-RECOMMEND",tips:this.data.isFromChangeSchedule?"以下为您推荐其他出发时间段的可改签车次":"以下为您推荐其他车站/出发时间段的车次"}];l=s.concat(o).concat(n)}return l},assemblyListByRule2:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],s=[],n=function(t){return 2===t.displayStatus},l=t.filter(n),u=t.filter((function(t){return!n(t)}));0!==l.length&&this.data.showTicketReserve&&i.default.context.isMMP&&(r.default.trafficModuleView("b_traffic_ucamhicf_mv"),l.length>5?l.splice(5,0,a):l.push(a));var o=this.data.isScheduleFold&&u.length>2,d=o?u.slice(0,2):u.slice(0);return o&&d.push({type:"FOLD-INACTIVE-SCHEDULES",tips:"展开查看全部已停售车次"}),(s=[].concat(e(l),e(d))).length>0&&(0===l.length?s.unshift({type:"FILTER-AND-RECOMMEND",tips:"以下为不可售车次"}):this.data.isFromChangeSchedule&&s.unshift({type:"FILTER-AND-RECOMMEND",tips:"以下为可选择改签的车次"})),s},filterByCondition:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[],s=[],a=t.filter((function(t){if(e.length>0&&-1===e.indexOf(t.departureStation))return s.push(t),!1;if(i.length>0&&-1===i.indexOf(t.arrivalStation))return s.push(t),!1;var a="string"==typeof t.departureTimeStr&&t.departureTimeStr.split(":"),n=60*a[0]*60+(a[1]?60*a[1]:0);if(r&&Array.isArray(r)&&r.length&&0===r.filter((function(t){return n>=t.mix&&n<=t.max})).length)return s.push(t),!1;return!0}));return{filterBusData:a,unFilterBusList:s}},sortList:function(t,e){var i="2010/10/10";return 2===t.displayStatus&&2!==e.displayStatus?-1:2!==t.displayStatus&&2===e.displayStatus?1:t.isOrderHistory&&!e.isOrderHistory?-1:!t.isOrderHistory&&e.isOrderHistory?1:1===t.scheduleType&&0===e.scheduleType?-1:0===t.scheduleType&&1===e.scheduleType?1:(Number(new Date(i+" "+e.departureTimeStr))-Number(new Date(i+" "+t.departureTimeStr)))*(this.data.bottomBarData[2].selected?1:-1)},getStationList:function(t,e,i){var r={};return t.forEach((function(t){1===e?t.departureStation&&(r[t.departureStation]=!1):t.arrivalStation&&(r[t.arrivalStation]=!1)})),Object.keys(r).map((function(t){return{label:t,selected:t===i}}))}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/list/js/sort.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/list/list-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request")),r=require("../../common/pay"),n={homePage:function(e){return(0,t.default)("bus.homePage",{data:e}).then((function(e){return e}))},routes:function(e){return(0,t.default)("bus.routes",{data:e}).then((function(e){return e}))},getData:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],r=arguments.length>1?arguments[1]:void 0,n="";return n=e?"bus.changeSchedules":"bus.list",(0,t.default)(n,{data:r}).then((function(e){return e}))},scheduleQuery:function(e){return(0,t.default)("bus.scheduleQuery",{data:e}).then((function(e){return e}))},scheduleVerify:function(e){return(0,t.default)("bus.scheduleVerify",{data:e}).then((function(e){return e}))},changeScheduleVerify:function(e){return(0,t.default)("bus.changeFee",{data:e}).then((function(e){return e}))},distributeCoupon:function(e){return(0,t.default)("bus.distributeCoupon",{data:e}).then((function(e){return e}))},reserve:function(e){return(0,t.default)("bus.reserve",{data:e,showCodeError:!1,extractData:!1,ignoreBusinessError:!0,method:"POST"}).then((function(e){return e}))},createChangeOrder:function(e){return(0,t.default)("bus.createChangeOrder",{data:Object.assign(e,(0,r.getWeixinParam)()),query:(0,r.getWeixinParam)(),method:"POST",ignoreBusinessError:!0,extractData:!1,showLoading:!0}).then((function(e){return e}))},getXproduct:function(e){return(0,t.default)("bus.xproduct",{data:e,timeout:2e3}).then((function(e){return e}))},coachCity2MtCity:function(e){return(0,t.default)("bus.coachCity2MtCity",{data:e,showCodeError:!1,ignoreBusinessError:!0}).then((function(e){return e}))},getRecommendTrainInfo:function(e){return(0,t.default)("apiTrain.recommendTrainInfo",{data:e,showCodeError:!1,ignoreBusinessError:!0}).then((function(e){return e}))}};exports.default=n;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/list/list-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/order-detail/detail-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var r=require("../../../@babel/runtime/helpers/objectSpread2"),t=e(require("../../common/request/request"));exports.default={getOrder:function(e){var d=arguments.length>1&&void 0!==arguments[1]&&arguments[1],u=arguments.length>2?arguments[2]:void 0,a=arguments.length>3?arguments[3]:void 0;return(0,t.default)("bus.orderDetail",{data:r({orderId:e,mtCityId:u},a),showLoading:d})},preRefund:function(e){return(0,t.default)("bus.preRefund",{showCodeError:!1,extractData:!1,data:{orderId:e},method:"POST"})},refundTicket:function(e){return(0,t.default)("bus.refundTicket",{data:r({},e),method:"POST",showLoading:!0})},rushTicket:function(e,r){return(0,t.default)("bus.rushTicket",{data:{orderId:e,returnTicketOrderId:r},method:"POST"})},issueTicket:function(e){return(0,t.default)("bus.issueTicket",{data:{orderId:e},method:"POST"})},cancelOrder:function(e){return(0,t.default)("bus.cancelOrder",{showCodeError:!1,extractData:!1,data:{orderId:e},query:{orderId:e},method:"POST",showLoading:!0})},cancelOrderCollect:function(e){return(0,t.default)("bus.cancelOrderCollect",{showCodeError:!1,extractData:!1,data:{orderId:e},query:{orderId:e},method:"POST",showLoading:!0})},cancelOrderRetry:function(e){return(0,t.default)("bus.cancelOrderRetry",{showCodeError:!1,extractData:!1,data:{orderId:e},query:{orderId:e},method:"POST",showLoading:!0})},createTask:function(e){return(0,t.default)("bus.createTask",{data:e,method:"POST"}).then((function(e){return e}))},getTicketMachineVoucher:function(e){return(0,t.default)("bus.distributeCoupon",{data:e}).then((function(e){return e}))},changeCheck:function(e){return(0,t.default)("bus.changeCheck",{data:e,ignoreBusinessError:!0,extractData:!1})}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/order-detail/detail-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/order-detail/js/compatible-wx-mmp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var a=e(require("../../../config/env")),t=require("../../../config/business"),r=e(require("../order-status")),i=e(require("../../../utils/util")),d=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});exports.default={backToPage:function(){if(a.default.context.isMMP)if(this.data.fromSource===t.ORDER_DETAIL_PAGE_SOURCE){if(this.data.isOrderProcess){var e=(this.data.orderInfo||{}).orderStatus;if([r.default.CANCEL,r.default.PAID,r.default.TICKET_SUCCESS,r.default.TICKETING,r.default.MONEY_REFUNDING,r.default.TICKET_REFUND_FAIL,r.default.TICKET_REFUND_SUCCESS,r.default.DEPART,r.default.CHANGING,r.default.CHANGE_SUCCESS].indexOf(e)>-1){var u=this.data.orderInfo||{},s=u.arrivalCityCode,o=void 0===s?"":s,f=u.arrivalCityName,l=void 0===f?"":f,n=u.departureCityCode,p=void 0===n?"":n,C=u.departureCityName,v=void 0===C?"":C,c=u.departureTime,m=void 0===c?"":c;d.navigateBackNative({extraData:{arrivalCityCode:o,arrivalCityName:l,departureCityCode:p,departureCityName:v,startDate:i.default.formatTime(m,"yyyy-MM-dd")}})}else e===r.default.TICKET_FAIL?d.navigateBack({delta:2}):d.navigateBack();return}d.navigateBack()}else d.navigateBackNative({});else d.navigateBack()},getSystemParams:function(){var e=d.getSystemInfoSync(),t=e.system||"",r="",i="",u=t.split(" ")[0]||"",s=t.split(" ")[1]||"";return a.default.context.isMMP&&(r=("group"===e.app?"meituan":e.app)||"",i=e.appVersion||""),{appNameAc:r,appVerAc:i,sysNameAc:u,sysVerAc:s}}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/order-detail/js/compatible-wx-mmp.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/order-detail/order-status.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={TO_PAY:"100",FAILED:"110",CANCEL:"120",PAID:"140",TICKETING:"180",TICKET_SUCCESS:"200",TICKET_FAIL:"201",MONEY_REFUNDING:"210",MONEY_REFUND_SUCCESS:"250",TICKET_REFUNDING:"260",TICKET_REFUND_FAIL:"270",TICKET_REFUND_SUCCESS:"280",TICKET_PARTIAL_REFUND_SUCCESS:"281",TICKET_PARTIAL_REFUND_FAIL:"282",DEPART:"300",MONEY_FORCE_REFUNDING:"310",MONEY_FORCE_REFUND_SUCCESS:"320",CHANGING:"400",CHANGE_SUCCESS:"410",CHANGE_FAIL:"420"};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/order-detail/order-status.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/passenger/passenger-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request")),r={addPassenger:function(e){return(0,t.default)("bus.passengers",{query:e,data:e,method:"POST"}).then((function(e){return e}))},updatePassenger:function(e,r){return(0,t.default)("bus.updatePassenger",{query:e,data:r,method:"POST"}).then((function(e){return e}))},deletePassenger:function(e){return(0,t.default)("bus.deletePassenger",{query:e,method:"POST"}).then((function(e){return e}))}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/passenger/passenger-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/pages/refund-list/refund-api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=e(require("../../common/request/request"));exports.default={getRefundList:function(e){var r=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return(0,t.default)("bus.getRefundList",{data:{orderId:e},showLoading:r})}};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/pages/refund-list/refund-api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/utils/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r,t){return(0,e.page)(r,t)};var e=require("../../npm/@dp/owl-wxapp/es6/index.js");
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/utils/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/utils/tools.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.systemInfo=exports.platform=exports.pixelRatioBack=exports.initEpidemicPolicyModalPopUp=exports.getSystemInfo=exports.getNavigationHeight=exports.getFingerprint=exports.channelEmit=exports.canIUse=void 0;var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),r=e(require("../config/env")),i=e(require("../../npm/@mtfe/wx-rc-finger/dist/finger.js")),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),a={},p=(exports.getSystemInfo=function(){var e=n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.systemInfo){e.next=2;break}return e.abrupt("return",a.systemInfo);case 2:return e.abrupt("return",new Promise((function(e){o.getSystemInfo({success:function(t){a.systemInfo=t,e(t)},fail:function(){e({})}})})));case 3:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),exports.systemInfo=o.getSystemInfoSync()||{}),u=exports.platform=/iOS\s/.test(p.system||"")?"iphone":"android",s=(exports.pixelRatioBack=750/(p.windowWidth||375),exports.getNavigationHeight=function(){var e="android"===u?25:48,t="android"===u?46:44;try{var n=o.getSystemInfoSync().statusBarHeight,r=o.getMenuButtonBoundingClientRect(),i=r.width,a=r.top,p=r.height,s=0===i?t:p+2*(a-n);return{statusBarHeight:n,contentHeight:s,navigationHeight:Number(s)+Number(n)}}catch(n){var f=e;return{statusBarHeight:f,contentHeight:t,navigationHeight:Number(t)+Number(f)}}},exports.canIUse=function(e,t){switch(e){case"getOpenerEventChannelEmit":return"function"==typeof t.getOpenerEventChannel&&"function"==typeof t.getOpenerEventChannel().emit;case"pageGetOpenerEventChannelEmit":return t.page&&"function"==typeof t.page.getOpenerEventChannel&&"function"==typeof t.page.getOpenerEventChannel().emit;case"getOpenerEventChannelOn":return"function"==typeof t.getOpenerEventChannel&&"function"==typeof t.getOpenerEventChannel().on;case"pageGetOpenerEventChannelOn":return t.page&&"function"==typeof t.page.getOpenerEventChannel&&"function"==typeof t.page.getOpenerEventChannel().on;default:return!1}});exports.channelEmit=function(e,t,n){s("getOpenerEventChannelEmit",e)?e.getOpenerEventChannel().emit(t,n):s("pageGetOpenerEventChannelEmit",e)&&e.page.getOpenerEventChannel().emit(t,n)},exports.getFingerprint=function(){var e=n(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.fingerprint){e.next=2;break}return e.abrupt("return",a.fingerprint);case 2:return e.abrupt("return",new Promise((function(e,t){r.default.context.isMMP?o.getRiskControlFingerprint({success:function(t){a.fingerprint=t.fingerprint,e(t.fingerprint)},fail:function(e){t(e)}}):i.default.g((function(t){a.fingerprint=t,e(t)}))})));case 3:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}(),exports.initEpidemicPolicyModalPopUp=function(e,t,n){var r=(t||{}).popUpPeriod,i=void 0===r?-1:r;if("number"!=typeof i||i<0)return!1;if(0===i)return!0;var a=o.getStorageSync(e)||[],p=a.findIndex((function(e){return e.routeKey===n}));if(p>-1){var u=a[p];return!(Date.now()-u.time<3600*i*1e3)&&(a.splice(p,1),a.unshift({routeKey:n,time:Date.now()}),o.setStorageSync(e,a),!0)}return a.unshift({routeKey:n,time:Date.now()}),o.setStorageSync(e,a.slice(0,5)),!0};
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/utils/tools.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("bus-miniprogram/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.getLeftTimer=exports.formatTimeDisplay=exports.filterAbleDate=exports.default=void 0;var n=require("../../@babel/runtime/helpers/typeof"),r=t(require("../npm/common-utils/dist/utils.js")),a=t(require("../../npm/date-fns/difference_in_calendar_days/index.js")),i=t(require("../../npm/date-fns/format/index.js")),u=t(require("../config/env")),o=e(require("../../npm/@mtfe/mt-weapp-city/index.js")),s=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});r.default.formatNumber=function(e){var t=e.toString();return t[1]?t:"0"+t},r.default.formatTime=function(e){var t,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd",a=r;if(!e)return"";if("object"!==n(e)){var i=parseInt(e);10===i.toString().length&&(i*=1e3),t=new Date(i)}else t=e;var u={"M+":t.getMonth()+1,"d+":t.getDate(),"h+":t.getHours(),"m+":t.getMinutes(),"s+":t.getSeconds(),"q+":Math.floor((t.getMonth()+3)/3),S:t.getMilliseconds(),w:"日一二三四五六"[t.getDay()]};for(var o in/(y+)/.test(a)&&(a=a.replace(RegExp.$1,String(t.getFullYear()).substr(4-RegExp.$1.length))),u)new RegExp("("+o+")").test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?u[o]:("00"+String(u[o])).substr(String(u[o]).length)));return a},r.default.getBusStartTimeStr=function(e){var t,n=e.departureTime,r=e.scheduleType,u=new Date(Number(n)),o="周"+"日一二三四五六".charAt(u.getDay());switch((0,a.default)(new Date,u)){case 0:o="今日";break;case-1:o="明日"}return t=1===r?"":(0,i.default)(u,"HH:mm"),"".concat((0,i.default)(u,"MM月DD日"),"（").concat(o,"）").concat(t?"".concat(t," 发车"):"发车")},r.default.getWeekByDate=function(e){var t=e?new Date(e):new Date,n="周"+"日一二三四五六".charAt(t.getDay()),r=(0,a.default)(new Date,t);return n=0===r?"今日":-1===r?"明日":n},r.default.strip=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:12;return+parseFloat(e.toPrecision(t))},r.default.isIphoneX=function(){var e=s.getSystemInfoSync();return/iphone\s{0,1}x|11|12|13/gi.test(e.model)},r.default.getNewArrBySplitArr=function(e,t){for(var n=t,r=e||[],a=0,i=a+n,u=r.length,o=[];i<=u;)o.push(r.slice(a,i)),a+=n,i+=n;return o.push(r.slice(a,i)),o.filter((function(e){return e.length}))},r.default.compress=function(e,t,n,r,a,i){return new Promise((function(u,o){s.getImageInfo({src:t,success:function(c){var l,f,d=c.width,p=c.height;Math.max(d,p)>n?d>p?(l=n,f=n*p/d):(f=n,l=n*d/p):(l=d,f=p),(i||a).setData({cWidth:l,cHeight:f});var g=s.createCanvasContext(e,a);g.clearRect(0,0,l,f),g.drawImage(t,0,0,l,f),g.draw(!1,(function(){setTimeout((function(){return s.canvasToTempFilePath({canvasId:e,quality:r,fileType:"jpg",success:function(e){u(e.tempFilePath)},fail:function(e){o(e)}},a)}),200)}))},fail:function(e){o(e)}})}))},r.default.validatePhone=function(e){return/^1[3456789]\d{9}$/.test(e)},r.default.autoCorrectPassengerName=function(e){return e&&e.replace(/\./g,"·")},r.default.autoCorrectPassengerNumber=function(e){return e&&e.replace(/x/g,"X")},r.default.verifyPassengerName=function(e){return/^([\u4E00-\u9FA5]|·){2,}$/.test(e)},r.default.validatePassenger=function(e){return e&&e.passengerName&&e.idNumber&&!1===e.isErrNameCopy&&!1===e.isErrCardCopy},r.default.isValidStationInfo=function(e){return!!(e&&e.latitude&&e.longitude)},r.default.getSelectedCityInfo=function(e){return u.default.context.isMMP?new Promise((function(t,n){s.getSelectedCityInfo({_mt:{sceneToken:e},success:function(e){t(e)},fail:function(e){n(e)}})})):o.getCityInfo({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:e}})},r.default.distance=function(e,t,n,r){var a=e*Math.PI/180,i=n*Math.PI/180,u=t*Math.PI/180,o=r*Math.PI/180,s=Math.cos(i)*Math.cos(a)*Math.cos(o-u)+Math.sin(a)*Math.sin(i);return 6378.137*Math.acos(s)};exports.formatTimeDisplay=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;return e<10?"0".concat(e):e},exports.getLeftTimer=function(e){var t=parseInt((e-(new Date).getTime())/1e3);return t<=0?null:{days:parseInt(t/60/60/24,10),hours:parseInt(t/60/60%24,10),minutes:parseInt(t/60%60,10),seconds:parseInt(t%60,10)}},exports.filterAbleDate=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1?arguments[1]:void 0;return e.length?e.filter((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Boolean(e[t])})):e},exports.default=r.default;
},{isPage:false,isComponent:false,currentFile:'bus-miniprogram/utils/util.js'});$gwx72_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_0 || [];
function gz$gwx72_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTitle']])
Z([3,'changeStation'])
Z([3,'search-station-change'])
Z([3,'https://p0.meituan.net/travelcube/7fd188f8b08c82a33032eeb463edb5cb2186.png'])
Z([[7],[3,'withBubble']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_0=true;
var x=['./bus-miniprogram/components/change-city-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_0_1()
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
}
var lK=_n('view')
_rz(z,lK,'catchtap',1,e,s,gg)
var aL=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(lK,aL)
_(oH,lK)
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/change-city-calendar/index.wxml'] = [$gwx72_XC_0, './bus-miniprogram/components/change-city-calendar/index.wxml'];else __wxAppCode__['bus-miniprogram/components/change-city-calendar/index.wxml'] = $gwx72_XC_0( './bus-miniprogram/components/change-city-calendar/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/change-city-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/change-city-calendar/index.js";define("bus-miniprogram/components/change-city-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../utils/util")),r=t(require("../../../npm/date-fns/format/index.js")),n=t(require("../../common/lx")),o=t(require("./api")),l=require("../../config/project"),d=require("../../config/business"),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{title:{type:String,value:"切换城市",observer:function(t){this.initShowTitle(t)}},cityData:{type:Object,value:{},observer:function(){this.setData({cityAndCalendar:e(e({},this.data.cityAndCalendar),this.data.cityData)})}},startDate:{type:String,value:"",observer:function(){this.initStartData()}},calendarRange:{type:Number,value:30},btnText:{type:String,value:"确定"},withBubble:{type:Boolean,value:!1}},data:{cityAndCalendar:{departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:"",startDate:""},dayCustomTip:{day:"",tip:""},historyCount:6,isShowTitle:"",hotArrivalCities:[],allArrivalCities:[],pageFrom:""},observers:{"cityAndCalendar.startDate":function(t){this.setData({dayCustomTip:{day:(0,r.default)(t,"MM月DD日"),tip:i.default.getWeekByDate(t)}})}},methods:{initShowTitle:function(t){this.setData({isShowTitle:Boolean(t)})},initStartData:function(){this.setData(a({},"cityAndCalendar.startDate",this.data.startDate))},selectStationFrom:function(){var t=this;s.navigateTo({url:l.CITY_URL+"?historyCount=".concat(this.data.historyCount,"&clickCityFrom=1"),events:{onCitySelect:function(e){var i=e.city,r=e.station;t.setData(a(a(a(a({},"cityAndCalendar.departureCityName",i.cityName),"cityAndCalendar.departureCityCode",i.cityCode),"cityAndCalendar.departureStationName",r.stationName),"cityAndCalendar.departureStationCode",r.stationCode));var n={cityType:2,departureCityCode:i.cityCode||"",departureCityName:i.cityName||""};o.default.cityList(n).then((function(a){t.setData({hotArrivalCities:a&&a.hotCityList||[],allArrivalCities:a&&a.allCityList||[]})}))}}}),this.triggerEvent("getPageFrom",l.CITY_URL),n.default.trafficModuleClick("b_traffic_ux3o8akv_mc")},selectStationTo:function(){var t=this;s.navigateTo({url:l.CITY_URL+"?historyCount=".concat(this.data.historyCount,"&clickCityFrom=0"),events:{onCitySelect:function(e){var i=e.city,r=e.station;t.setData(a(a(a(a({},"cityAndCalendar.arrivalCityName",i.cityName),"cityAndCalendar.arrivalCityCode",i.cityCode),"cityAndCalendar.arrivalStationName",r.stationName),"cityAndCalendar.arrivalStationCode",r.stationCode))}},success:function(a){var e=t.data,i=e.hotArrivalCities,r=e.allArrivalCities;a.eventChannel.emit("toCities",{hotArrivalCities:i,allArrivalCities:r})}}),this.triggerEvent("getPageFrom",l.CITY_URL),n.default.trafficModuleClick("b_traffic_xmtr0ttb_mc"),n.default.trafficModuleView("b_traffic_g5wvyrmo_mv")},changeStation:function(){var t=this,a=this.data.cityAndCalendar,e=a.departureCityName,i=a.departureCityCode,r=a.departureStationName,n=a.departureStationCode,l=a.arrivalCityName,c=a.arrivalCityCode,C=a.arrivalStationName,u=a.arrivalStationCode,y=a.startDate;this.setData({cityAndCalendar:{departureCityName:l,departureCityCode:c,departureStationName:C,departureStationCode:u,arrivalCityName:e,arrivalCityCode:i,arrivalStationName:r,arrivalStationCode:n,startDate:y}});var v=s.getStorageSync(d.SEARCH_FROM),f=s.getStorageSync(d.SEARCH_TO);if(v&&v.length&&f&&f.length){var m=v[0],h=f[0];(v=v.filter((function(t){return t.displayName!==h.displayName}))).unshift(h),(f=f.filter((function(t){return t.displayName!==m.displayName}))).unshift(m),v=v.slice(0,d.SEARCH_MAX_LEN),f=f.slice(0,d.SEARCH_MAX_LEN),s.setStorageSync(d.SEARCH_FROM,v),s.setStorageSync(d.SEARCH_TO,f),o.default.cityList({cityType:2,departureCityCode:c||"",departureCityName:l||""}).then((function(a){t.setData({hotArrivalCities:a&&a.hotCityList||[],allArrivalCities:a&&a.allCityList||[]})}))}},searchDay:function(){var t=this;n.default.trafficModuleClick("b_traffic_7ngrg0vv_mc");var e=this.data,i=e.calendarRange,o=e.cityAndCalendar;s.navigateTo({url:l.CALENDAR_URL+"?avaliableDispatchDays=".concat(i,"&startDate=").concat(o.startDate,"&completionMonth=true"),events:{onDateSelect:function(e){var i=e.date;i&&t.setData(a({},"cityAndCalendar.startDate",(0,r.default)(i,"YYYY-MM-DD")),(function(){t.triggerEvent("handleStartDateChange",t.data.cityAndCalendar.startDate)}))}}}),this.triggerEvent("getPageFrom",l.CALENDAR_URL),n.default.trafficModuleView("b_traffic_q7mmi310_mv")},confirm:function(){this.triggerEvent("clickBtn",this.data.cityAndCalendar)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/change-city-calendar/index.js'});require("bus-miniprogram/components/change-city-calendar/index.js");$gwx72_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_1 || [];
function gz$gwx72_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rightbtnhandler'])
Z([[7],[3,'changeScheduleFailModalData']])
Z([[2,'&&'],[[7],[3,'showStationNumber']],[[7],[3,'departureStationNumber']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_1=true;
var x=['./bus-miniprogram/components/change-schedule-fail-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_1_1()
var eN=_mz(z,'half-modal',['bind:rightbtnhandler',0,'modalData',1],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,2,e,s,gg)){bO.wxVkey=1
}
bO.wxXCkey=1
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/change-schedule-fail-modal/index.wxml'] = [$gwx72_XC_1, './bus-miniprogram/components/change-schedule-fail-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/components/change-schedule-fail-modal/index.wxml'] = $gwx72_XC_1( './bus-miniprogram/components/change-schedule-fail-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/change-schedule-fail-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/change-schedule-fail-modal/index.js";define("bus-miniprogram/components/change-schedule-fail-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{changeScheduleFailModalData:{type:Object,value:{modalTitle:"美团汽车票温馨提示",isShow:!1,showCloseBtn:!0,rightBtnText:"我知道了"}},departureStationNumber:{type:String,value:""},changeScheduleFailMessage:{type:String,value:""},showStationNumber:{type:Boolean,value:!0}},methods:{rightbtnhandler:function(){this.triggerEvent("changeScheduleFailModalConfirm")},call:function(t){var a=(t.currentTarget&&t.currentTarget.dataset).number;e.makePhoneCall({phoneNumber:a||""})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/change-schedule-fail-modal/index.js'});require("bus-miniprogram/components/change-schedule-fail-modal/index.js");$gwx72_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_2 || [];
function gz$gwx72_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-navigation'])
Z([a,[3,'padding-top: '],[[2,'||'],[[7],[3,'statusBarHeight']],[1,25]],[3,'px;  background-color: '],[[6],[[7],[3,'header']],[3,'theme']],[3,';']])
Z([[6],[[7],[3,'header']],[3,'isShowLeftArrow']])
Z([3,'handleArrowTap'])
Z([3,'navigation-arrow-icon'])
Z([a,[3,'height: '],[[7],[3,'contentHeight']],[3,'px; top: '],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'arrow-image'])
Z([[6],[[7],[3,'header']],[3,'arrowUrl']])
Z([3,'navigation-content'])
Z([a,z[5][1],z[5][2],z[5][5]])
Z([[6],[[7],[3,'header']],[3,'showTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_2=true;
var x=['./bus-miniprogram/components/custom-navigation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_2_1()
var xQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['catchtap',3,'class',1,'style',2],[],e,s,gg)
var cT=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(fS,cT)
_(oR,fS)
}
var hU=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,10,e,s,gg)){oV.wxVkey=1
}
else{oV.wxVkey=2
var cW=_n('slot')
_(oV,cW)
}
oV.wxXCkey=1
_(xQ,hU)
oR.wxXCkey=1
oR.wxXCkey=3
_(r,xQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/custom-navigation/index.wxml'] = [$gwx72_XC_2, './bus-miniprogram/components/custom-navigation/index.wxml'];else __wxAppCode__['bus-miniprogram/components/custom-navigation/index.wxml'] = $gwx72_XC_2( './bus-miniprogram/components/custom-navigation/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/custom-navigation/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/custom-navigation/index.js";define("bus-miniprogram/components/custom-navigation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/tools"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{headerData:{type:Object,value:{title:"标题",theme:"#fff",arrowUrl:"",isShowLeftArrow:!0}}},options:{},data:{statusBarHeight:"",contentHeight:"",header:{showTitle:!0,title:"",theme:"#ffffff",arrowUrl:"https://p1.meituan.net/travelcube/35c5d006c4f39c44fedb37df0e05ba9b1013.png",isShowLeftArrow:!0,customBack:!1}},lifetimes:{ready:function(){this.getNavigationHeight()}},ready:function(){this.getNavigationHeight()},observers:{headerData:function(){this.setData({header:Object.assign({},this.data.header,this.data.headerData)})}},methods:{getNavigationHeight:function(){var e=(0,t.getNavigationHeight)(),a=e.statusBarHeight,i=e.contentHeight;this.setData({statusBarHeight:a,contentHeight:i})},handleArrowTap:function(){this.data.header.customBack?this.triggerEvent("navigateBack"):e.navigateBack()}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/custom-navigation/index.js'});require("bus-miniprogram/components/custom-navigation/index.js");$gwx72_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_3 || [];
function gz$gwx72_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'&&'],[[7],[3,'tabNames']],[[2,'>'],[[6],[[7],[3,'tabNames']],[3,'length']],[1,1]]])
Z([3,'scroll'])
Z([3,'scrollToBottom'])
Z([1,false])
Z([1,true])
Z([[7],[3,'scrollViewHeight']])
Z(z[6])
Z([3,'true'])
Z(z[6])
Z([a,[3,'height: '],[[7],[3,'autoHeight']]])
Z(z[5])
Z([[7],[3,'stationConsultInfo']])
Z([3,'station-info'])
Z([3,'station-info-icon'])
Z([3,'https://p0.meituan.net/travelcube/aeb4b83404b8e3723d56ea2a35aad0802612.png'])
Z([[6],[[7],[3,'stationConsultInfo']],[3,'note']])
Z([3,'station'])
Z([[6],[[7],[3,'stationConsultInfo']],[3,'stationNumberList']])
Z([3,'index'])
Z([3,'station-info-desc'])
Z([[6],[[7],[3,'station']],[3,'consultingAddress']])
Z([[2,'&&'],[[6],[[7],[3,'station']],[3,'phoneNumberList']],[[6],[[6],[[7],[3,'station']],[3,'phoneNumberList']],[3,'length']]])
Z([[6],[[7],[3,'station']],[3,'backupNote']])
Z([[7],[3,'artificialConfigInfo']])
Z([3,'policy-info'])
Z([3,'policy-header'])
Z([[6],[[7],[3,'artificialConfigInfo']],[3,'title']])
Z([[6],[[7],[3,'artificialConfigInfo']],[3,'updateTimeStr']])
Z([3,'config'])
Z([[6],[[7],[3,'artificialConfigInfo']],[3,'artificialConfigList']])
Z(z[20])
Z([3,'policy-item'])
Z([[6],[[7],[3,'config']],[3,'note']])
Z([[2,'>'],[[6],[[6],[[7],[3,'artificialConfigInfo']],[3,'artificialConfigList']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'config']],[3,'content']])
Z(z[20])
Z([3,'cityConfigInfo'])
Z([[7],[3,'cityConfigInfo']])
Z([[2,'&&'],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'cityName']]])
Z(z[26])
Z(z[27])
Z([[2,'&&'],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'riskLevel']],[[6],[[7],[3,'EPIDEMIC_RISK_LEVEL']],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'riskLevel']]]])
Z([[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'updateTimeStr']])
Z([3,'policy-content'])
Z([[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'backupNote']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'gwyPhoneList']],[[6],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'gwyPhoneList']],[3,'length']]])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'gwyPhoneList']],[3,'length']],[1,2]])
Z([3,'policy-folder'])
Z([[6],[[7],[3,'phoneListFolder']],[[6],[[7],[3,'cityConfigInfo']],[3,'propName']]])
Z([3,'switchFolder'])
Z([[6],[[7],[3,'cityConfigInfo']],[3,'propName']])
Z([3,'phoneListFolder'])
Z([3,'folder-icon'])
Z([3,'https://p0.meituan.net/travelcube/97c5e879dc7c6b99bad2f6bd0076a4291615.png'])
Z(z[51])
Z(z[52])
Z(z[53])
Z(z[54])
Z([3,'https://p0.meituan.net/travelcube/fd264cc4726c7dfbd73d81c6bc26a00b1589.png'])
Z([[6],[[6],[[7],[3,'cityConfigInfo']],[3,'value']],[3,'detail']])
Z(z[49])
Z([[6],[[7],[3,'detailFolder']],[[6],[[7],[3,'cityConfigInfo']],[3,'propName']]])
Z(z[51])
Z(z[52])
Z([3,'detailFolder'])
Z(z[54])
Z(z[55])
Z(z[51])
Z(z[52])
Z(z[66])
Z(z[54])
Z(z[60])
Z([[2,'!'],[[6],[[7],[3,'detailFolder']],[[6],[[7],[3,'cityConfigInfo']],[3,'propName']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_3=true;
var x=['./bus-miniprogram/components/epidemic-policy-notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_3_1()
var lY=_mz(z,'half-modal',['bind:onRequestLx',0,'modalData',1],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,2,e,s,gg)){aZ.wxVkey=1
}
var t1=_mz(z,'scroll-view',['bindscroll',3,'bindscrolltolower',1,'bounces',2,'enhanced',3,'scrollIntoView',4,'scrollWithAnimation',5,'scrollY',6,'showScrollbar',7,'style',8,'throttle',9],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,13,e,s,gg)){e2.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',14,e,s,gg)
var x5=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(o4,x5)
var o6=_n('view')
var f7=_v()
_(o6,f7)
if(_oz(z,17,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_n('view')
_rz(z,aDB,'class',21,cAB,o0,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,22,cAB,o0,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,23,cAB,o0,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_v()
_(eFB,bGB)
if(_oz(z,24,cAB,o0,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(oBB,aDB)
return oBB
}
c8.wxXCkey=2
_2z(z,19,h9,e,s,gg,c8,'station','index','index')
f7.wxXCkey=1
_(o4,o6)
_(e2,o4)
}
var b3=_v()
_(t1,b3)
if(_oz(z,25,e,s,gg)){b3.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',26,e,s,gg)
var xIB=_n('view')
_rz(z,xIB,'class',27,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,28,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,29,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(oHB,xIB)
var cLB=_v()
_(oHB,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_n('view')
_rz(z,aRB,'class',33,cOB,oNB,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,34,cOB,oNB,gg)){tSB.wxVkey=1
var bUB=_v()
_(tSB,bUB)
if(_oz(z,35,cOB,oNB,gg)){bUB.wxVkey=1
}
bUB.wxXCkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,36,cOB,oNB,gg)){eTB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=2
_2z(z,31,hMB,e,s,gg,cLB,'config','index','index')
_(b3,oHB)
}
var oVB=_v()
_(t1,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_v()
_(cZB,o2B)
if(_oz(z,40,fYB,oXB,gg)){o2B.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',41,fYB,oXB,gg)
var o4B=_n('view')
_rz(z,o4B,'class',42,fYB,oXB,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,43,fYB,oXB,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,44,fYB,oXB,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(c3B,o4B)
var t7B=_n('view')
_rz(z,t7B,'class',45,fYB,oXB,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,46,fYB,oXB,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,47,fYB,oXB,gg)){b9B.wxVkey=1
var xAC=_v()
_(b9B,xAC)
if(_oz(z,48,fYB,oXB,gg)){xAC.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',49,fYB,oXB,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,50,fYB,oXB,gg)){fCC.wxVkey=1
var cDC=_mz(z,'view',['catchtap',51,'data-inner',1,'data-prop',2],[],fYB,oXB,gg)
var hEC=_mz(z,'image',['class',54,'src',1],[],fYB,oXB,gg)
_(cDC,hEC)
_(fCC,cDC)
}
else{fCC.wxVkey=2
var oFC=_mz(z,'view',['catchtap',56,'data-inner',1,'data-prop',2],[],fYB,oXB,gg)
var cGC=_mz(z,'image',['class',59,'src',1],[],fYB,oXB,gg)
_(oFC,cGC)
_(fCC,oFC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
fCC.wxXCkey=3
_(xAC,oBC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,61,fYB,oXB,gg)){o0B.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',62,fYB,oXB,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,63,fYB,oXB,gg)){aJC.wxVkey=1
var tKC=_mz(z,'view',['catchtap',64,'data-inner',1,'data-prop',2],[],fYB,oXB,gg)
var eLC=_mz(z,'image',['class',67,'src',1],[],fYB,oXB,gg)
_(tKC,eLC)
_(aJC,tKC)
}
else{aJC.wxVkey=2
var bMC=_mz(z,'view',['catchtap',69,'data-inner',1,'data-prop',2],[],fYB,oXB,gg)
var oNC=_mz(z,'image',['class',72,'src',1],[],fYB,oXB,gg)
_(bMC,oNC)
_(aJC,bMC)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
aJC.wxXCkey=3
_(o0B,lIC)
var oHC=_v()
_(o0B,oHC)
if(_oz(z,74,fYB,oXB,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
o0B.wxXCkey=3
_(c3B,t7B)
_(o2B,c3B)
}
o2B.wxXCkey=1
o2B.wxXCkey=3
return cZB
}
oVB.wxXCkey=4
_2z(z,39,xWB,e,s,gg,oVB,'cityConfigInfo','index','')
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
_(lY,t1)
aZ.wxXCkey=1
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/epidemic-policy-notice/index.wxml'] = [$gwx72_XC_3, './bus-miniprogram/components/epidemic-policy-notice/index.wxml'];else __wxAppCode__['bus-miniprogram/components/epidemic-policy-notice/index.wxml'] = $gwx72_XC_3( './bus-miniprogram/components/epidemic-policy-notice/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/epidemic-policy-notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/epidemic-policy-notice/index.js";define("bus-miniprogram/components/epidemic-policy-notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Objectentries");var i=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../config/business"),n=require("../../utils/tools"),o=t(require("../../common/lx")),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),s=[],l=getApp();Component({properties:{epidemicPolicyModalData:{type:Object,value:{},observer:function(){this.initScrollViewHeight(),this.initNavigationTabIndex()}},tabIndex:{type:Number,value:-1},scrollView:{type:String,value:""},closePolicyModalByself:{type:Boolean,value:!0},epidemicPolicyInfo:{type:Object,value:{},observer:function(t){t&&this.initTabs()}}},data:{EPIDEMIC_RISK_LEVEL:a.EPIDEMIC_RISK_LEVEL,scrollViewHeight:"",autoHeight:"100vh",noticeItemBottoms:[],navigationTabIndex:0,stationConsultInfo:null,artificialConfigInfo:null,tabNames:[],cityConfigInfo:[],phoneListFolder:{depCity:!0,arrCity:!0},detailFolder:{depCity:!0,arrCity:!0}},pageLifetimes:{resize:function(){this.initHeight(!1)}},observers:{tabNames:function(){this.initHeight(!0)}},methods:{initHeight:function(){var t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],e=l.globalData,i=e.windowHeight,a=void 0===i?n.systemInfo.windowHeight:i,o=e.pixelRatio,r=void 0===o?n.pixelRatioBack:o,s=this.data.tabNames.length>1?206:96;this.comp&&t?this.setData({autoHeight:.7*a*r-s+"rpx",scrollViewHeight:this.data.scrollView||""}):this.setData({autoHeight:.7*a*r-s+"rpx"}),this.initNoticeItem()},initTabs:function(){var t=this.data.epidemicPolicyInfo||{},e=t.stationConsultInfo,i=t.artificialConfigInfo,a=t.depCityConfigInfo,n=t.arrCityConfigInfo,o=[];s=[],e&&i?(o.push(e.title),s.push([1,2])):e?(o.push(e.title),s.push([1])):i&&(o.push(i.title),s.push([2])),a&&a.cityName&&(o.push(a.cityName),s.push([3])),n&&n.cityName&&(o.push(n.cityName),s.push([4])),this.setData({stationConsultInfo:e,artificialConfigInfo:i,cityConfigInfo:[{propName:"depCity",value:a},{propName:"arrCity",value:n}],tabNames:o})},switchFolder:function(t){var e=this,a=t.currentTarget&&t.currentTarget.dataset||{},n=a.prop,o=a.inner;n&&o&&this.setData(i({},n+"."+o,!this.data[n][o]),(function(){e.initHeight(!1)}))},closeModal:function(){this.data.closePolicyModalByself&&(this.setData({scrollViewHeight:"",phoneListFolder:{depCity:!0,arrCity:!0},detailFolder:{depCity:!0,arrCity:!0}}),this.triggerEvent("closePolicyModal"))},initScrollViewHeight:function(){this.setData({scrollViewHeight:this.data.scrollView||""})},initNavigationTabIndex:function(){var t=this.getNavigationTabIndexByTabIndex(this.data.tabIndex);this.setData({navigationTabIndex:t})},getNavigationTabIndexByTabIndex:function(t){var e=s.findIndex((function(e){return e.indexOf(t)>-1}));return e>0?e:0},getTabIndexByNavigationTabIndex:function(t){return s&&s.length&&t>=0&&t<=2?s[t][0]:0},clickTab:function(t){var e=(t.currentTarget&&t.currentTarget.dataset||{}).value,i=void 0===e?0:e,a=this.getTabIndexByNavigationTabIndex(Number(i));this.setData({navigationTabIndex:Number(i),scrollViewHeight:"notice-item-"+Number(a)})},initNoticeItem:function(){var t=this,i=0,a=setInterval((function(){i++,t.getNoticeItemHeight().then((function(n){if(n&&(r=n,(l=Object.entries(r)).length&&l.filter((function(t){var i=e(t,2);return i[0],0!==i[1]})))){var o=s.map((function(t){return n["notice-item-"+t[t.length-1]]}));return t.setData({noticeItemBottoms:o}),void clearInterval(a)}var r,l;i>20&&clearInterval(a)})).catch((function(){i>20&&clearInterval(a)}))}),50)},getNoticeItemHeight:function(){var t=this;return new Promise((function(e,i){var a=t.createSelectorQuery();a?a.selectAll(".notice-item").boundingClientRect((function(t){var i={};t.length>1&&t.forEach((function(e){var a=e.bottom-t[0].top;i[e.id]=a})),e(i)})).exec():i()}))},scroll:function(t){var e=t.detail,i=e.scrollTop,a=e.deltaY,n=this.data.noticeItemBottoms,o=this.data.navigationTabIndex;a<0&&i>n[o]&&this.setData({navigationTabIndex:o+1<n.length?o+1:n.length-1}),a>0&&i<n[o-1]-50&&this.setData({navigationTabIndex:o-1>0?o-1:0})},scrollToBottom:function(){this.setData({navigationTabIndex:this.data.noticeItemBottoms.length-1})},call:function(t){var e=t.currentTarget&&t.currentTarget.dataset,i=e.number,a=e.type,n=e.index,s=void 0===n?"":n;switch(a){case"station":o.default.trafficModuleClick("b_traffic_4xwvujqm_mc",{index:s});break;case"depCity":o.default.trafficModuleClick("b_traffic_wzhybz61_mc");break;case"arrCity":o.default.trafficModuleClick("b_traffic_60lm1kdo_mc")}r.makePhoneCall({phoneNumber:i||""})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/epidemic-policy-notice/index.js'});require("bus-miniprogram/components/epidemic-policy-notice/index.js");$gwx72_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_4 || [];
function gz$gwx72_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'catchtouchmove'])
Z([3,'half-modal'])
Z([a,[3,'half-modal-view '],[[2,'?:'],[[7],[3,'isShow']],[1,''],[1,'half-modal-view-animation']]])
Z([[2,'||'],[[6],[[7],[3,'modalData']],[3,'style']],[1,'']])
Z([[6],[[7],[3,'modalData']],[3,'modalTitle']])
Z([[6],[[7],[3,'modalData']],[3,'showCloseBtn']])
Z([3,'hideModalHandler'])
Z([3,'half-modal-view-close'])
Z([3,'https://p0.meituan.net/travelcube/5929a27f26cbad6d3750eb46db8907fb4076.png'])
Z([[2,'!'],[[6],[[7],[3,'modalData']],[3,'hideBottomBtn']]])
Z([a,[3,'half-modal-view-button-list '],[[2,'?:'],[[7],[3,'isIPX']],[1,'feed-bottom-view-IPX'],[1,'feed-bottom-view']]])
Z([[2,'||'],[[6],[[7],[3,'modalData']],[3,'buttonListStyle']],[1,'']])
Z([[6],[[7],[3,'modalData']],[3,'leftBtnText']])
Z([[6],[[7],[3,'modalData']],[3,'rightBtnText']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_4=true;
var x=['./bus-miniprogram/components/half-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_4_1()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var fQC=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var cRC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,5,e,s,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,6,e,s,gg)){oTC.wxVkey=1
var oVC=_mz(z,'image',['catchtap',7,'class',1,'src',2],[],e,s,gg)
_(oTC,oVC)
}
var lWC=_n('slot')
_(cRC,lWC)
var cUC=_v()
_(cRC,cUC)
if(_oz(z,10,e,s,gg)){cUC.wxVkey=1
var aXC=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,13,e,s,gg)){tYC.wxVkey=1
}
var eZC=_v()
_(aXC,eZC)
if(_oz(z,14,e,s,gg)){eZC.wxVkey=1
}
tYC.wxXCkey=1
eZC.wxXCkey=1
_(cUC,aXC)
}
hSC.wxXCkey=1
oTC.wxXCkey=1
oTC.wxXCkey=3
cUC.wxXCkey=1
_(fQC,cRC)
_(oPC,fQC)
}
oPC.wxXCkey=1
oPC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/half-modal/index.wxml'] = [$gwx72_XC_4, './bus-miniprogram/components/half-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/components/half-modal/index.wxml'] = $gwx72_XC_4( './bus-miniprogram/components/half-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/half-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/half-modal/index.js";define("bus-miniprogram/components/half-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../utils/util")),a=t(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js"));Component({externalClasses:["container-class"],properties:{modalData:{type:Object,value:{}},compatibleExternalStyle:{type:Boolean,value:!1}},options:{multipleSlots:!0},data:{isIPX:e.default.isIphoneX(),isShow:!1},observers:{"modalData.isShow":function(t){this.data.isShow!==t&&this.setData({isShow:t})},isShow:function(t){a.default.emit("modalShowChange",t)}},lifetimes:{detached:function(){a.default.emit("modalShowChange",!1)}},methods:{catchtouchmove:function(){},leftBtnHandler:function(){this.triggerEvent("leftbtnhandler",this.data.modalData.leftBtnText),this.setData({isShow:!1})},rightBtnHandler:function(){this.data.modalData.rightBtnDisabled||(this.triggerEvent("rightbtnhandler",this.data.modalData.rightBtnText),this.data.modalData.isTips?this.hideModalHandler():this.setData({isShow:!1}))},hideModalHandler:function(){this.data.modalData.isNeedReqLx&&this.triggerEvent("onRequestLx"),this.data.modalData.isCatchClose?this.triggerEvent("hideModalHandler",{},{}):this.setData({isShow:!1})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/half-modal/index.js'});require("bus-miniprogram/components/half-modal/index.js");$gwx72_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_5 || [];
function gz$gwx72_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'meituan-logo-image'])
Z([3,'https://p0.meituan.net/travelcube/a58b81fcd76401df8b887d9a382bb50d5118.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_5=true;
var x=['./bus-miniprogram/components/meituan-logo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_5_1()
var o2C=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,o2C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/meituan-logo/index.wxml'] = [$gwx72_XC_5, './bus-miniprogram/components/meituan-logo/index.wxml'];else __wxAppCode__['bus-miniprogram/components/meituan-logo/index.wxml'] = $gwx72_XC_5( './bus-miniprogram/components/meituan-logo/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/meituan-logo/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/meituan-logo/index.js";define("bus-miniprogram/components/meituan-logo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/util"));Component({externalClasses:["logo-class"],properties:{},data:{isIPX:e.default.isIphoneX(),selector:"#meituan-logo"},methods:{}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/meituan-logo/index.js'});require("bus-miniprogram/components/meituan-logo/index.js");$gwx72_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_6 || [];
function gz$gwx72_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showNoticeTips']])
Z([3,'tip'])
Z([[7],[3,'tipsPopList']])
Z([3,'index'])
Z([3,'clickItem'])
Z([3,'stopTouchMove'])
Z(z[1])
Z([[6],[[7],[3,'tip']],[3,'content']])
Z([[6],[[7],[3,'tip']],[3,'id']])
Z([[6],[[7],[3,'tip']],[3,'title']])
Z([3,'tip-laba'])
Z([[2,'||'],[[6],[[7],[3,'tip']],[3,'iconUrl']],[1,'https://p0.meituan.net/travelcube/e8a40daedc2a90d6b05653f6382f11851285.png']])
Z([3,'tip-arrow'])
Z([3,'https://p1.meituan.net/travelcube/b508a5d1564d0b606871ebe8e1c72bad906.png'])
Z([[7],[3,'showVoucherTips']])
Z([3,'clickVoucherTips'])
Z([3,'common-notice voucher-tips'])
Z([[2,'||'],[[7],[3,'noticeTipStyle']],[1,'']])
Z([3,'notice-laba'])
Z([1,'https://p1.meituan.net/travelcube/810e58746c1cc4404191929367f98f462309.png'])
Z(z[12])
Z([3,'https://p1.meituan.net/travelcube/8d16adb23ab18ebdbec977746557b22b898.png'])
Z([[7],[3,'showJumpTips']])
Z([3,'clickJumpTips'])
Z([3,'common-notice notice'])
Z([[6],[[6],[[7],[3,'tipsJumpList']],[1,0]],[3,'linkUrl']])
Z([[6],[[6],[[7],[3,'tipsJumpList']],[1,0]],[3,'id']])
Z([[6],[[6],[[7],[3,'tipsJumpList']],[1,0]],[3,'title']])
Z(z[17])
Z([3,'back-img'])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'https://p0.meituan.net/travelcube/927f789357d53eb7863e72c693468e6a27395.png'])
Z(z[18])
Z(z[25])
Z(z[26])
Z(z[27])
Z([[2,'||'],[[6],[[6],[[7],[3,'tipsJumpList']],[1,0]],[3,'iconUrl']],[1,'https://p0.meituan.net/travelcube/f2cd4c0580045efee3f30b0c085e88173455.png']])
Z([[7],[3,'showTicketTips']])
Z([3,'ticket-close-icon'])
Z([3,'https://p1.meituan.net/travelcube/05b9681cd0a09e026aab0b1cd0f1a8e53024.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_6=true;
var x=['./bus-miniprogram/components/niche/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_6_1()
var o4C=_v()
_(r,o4C)
if(_oz(z,0,e,s,gg)){o4C.wxVkey=1
var o8C=_v()
_(o4C,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_mz(z,'swiper-item',['bindtap',4,'catchtouchmove',1,'class',2,'data-content',3,'data-id',4,'data-title',5],[],lAD,o0C,gg)
var bED=_mz(z,'image',['class',10,'src',1],[],lAD,o0C,gg)
_(eDD,bED)
var oFD=_mz(z,'image',['class',12,'src',1],[],lAD,o0C,gg)
_(eDD,oFD)
_(aBD,eDD)
return aBD
}
o8C.wxXCkey=4
_2z(z,2,c9C,e,s,gg,o8C,'tip','index','index')
}
var f5C=_v()
_(r,f5C)
if(_oz(z,14,e,s,gg)){f5C.wxVkey=1
var xGD=_mz(z,'view',['bindtap',15,'class',1,'style',2],[],e,s,gg)
var oHD=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(xGD,oHD)
var fID=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(xGD,fID)
_(f5C,xGD)
}
var c6C=_v()
_(r,c6C)
if(_oz(z,22,e,s,gg)){c6C.wxVkey=1
var cJD=_mz(z,'view',['bindtap',23,'class',1,'data-content',2,'data-id',3,'data-title',4,'style',5],[],e,s,gg)
var hKD=_mz(z,'image',['class',29,'data-content',1,'data-id',2,'data-title',3,'src',4],[],e,s,gg)
_(cJD,hKD)
var oLD=_mz(z,'image',['class',34,'data-content',1,'data-id',2,'data-title',3,'src',4],[],e,s,gg)
_(cJD,oLD)
_(c6C,cJD)
}
var h7C=_v()
_(r,h7C)
if(_oz(z,39,e,s,gg)){h7C.wxVkey=1
var cMD=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(h7C,cMD)
}
o4C.wxXCkey=1
o4C.wxXCkey=3
f5C.wxXCkey=1
f5C.wxXCkey=3
c6C.wxXCkey=1
c6C.wxXCkey=3
h7C.wxXCkey=1
h7C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/niche/index.wxml'] = [$gwx72_XC_6, './bus-miniprogram/components/niche/index.wxml'];else __wxAppCode__['bus-miniprogram/components/niche/index.wxml'] = $gwx72_XC_6( './bus-miniprogram/components/niche/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/niche/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/niche/index.js";define("bus-miniprogram/components/niche/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../common/lx")),s=require("../../common/route"),o=require("../../utils/util"),n=0;Component({properties:{isList:{type:Boolean,value:!1},noticeText:{type:String,value:""},noticeModalText:{type:String,value:""},tipsInfo:{type:Object,value:null,observer:function(t){this.initTipsInfo(t)}},noticeTipStyle:{type:String,value:""}},data:{modalData:{rightBtnText:"确认",modalTitle:"美团汽车票温馨提示",isShow:!1,isTips:!0,isNeedReqLx:!0},currentTip:{id:"",title:""},tipModalcontext:"",showNoticeTips:!1,showVoucherTips:!1,showJumpTips:!1,showTicketTips:!1,ticketRemindText:null,tipsPopList:[],tipsJumpList:[],tipsCouponRemind:null,tipsData:{tipModalcontext:"",showNoticeTips:!1,showVoucherTips:!1,tipsCouponRemind:null},countDownTime:""},observers:{tipsPopList:function(t){t.length>0&&t.forEach((function(t){i.default.trafficModuleView("b_traffic_ikzqooby_mv",{exchange_resource_id:t.id,message:t.title,tips_type:"tipsPopList"})}))},"tipsJumpList, tipsPopList":function(t,e){if(0===e.length&&t.length>0){var s=t[0]||{},o=s.id,n=void 0===o?"":o,a=s.title,r=void 0===a?"":a;i.default.trafficModuleView("b_traffic_ikzqooby_mv",{exchange_resource_id:n,message:r,tips_type:"tipsJumpList"})}}},methods:{stopTouchMove:function(){},initTipsInfo:function(t){var s=t||{},a=(0,o.filterAbleDate)((s.resourceNiche||{}).tipsPopList||[],"title"),r=(0,o.filterAbleDate)((s.resourceNiche||{}).tipsJumpList||[],"title"),c=(s.couponRemind||{}).singleCouponRemind||null,p=s.ticketRemindText||null,u=!1,l=!1,h=!1,d=!1,f="";if(n&&(clearInterval(n),n=0),p)d=!0;else if(a&&a.length)u=!0;else if(c){var m=this,T=c.endTime||0,g=(new Date).getTime(),v=c.discountAmount;T-g>0?(l=!0,f=this.getTimeInfo(T),n=setInterval((function(){m.showLeftTimer(T)}),1e3),i.default.trafficModuleView("b_traffic_ikzqooby_mv",{exchange_resource_id:"",message:"您有一张".concat(v,"元优惠券"),tips_type:"couponRemind"})):this.changeShowTips(a,r)}else r&&r.length&&(h=!0);var _=e(e({},this.data.tipsData),{},{showNoticeTips:u,showVoucherTips:l,tipsCouponRemind:c});this.setData({showNoticeTips:u,showVoucherTips:l,showJumpTips:h,tipsPopList:a,tipsJumpList:r,tipsCouponRemind:c,tipsData:_,countDownTime:f,showTicketTips:d,ticketRemindText:p}),this.triggerEvent("setTipsData",_)},showLeftTimer:function(t){var e=this.getTimeInfo(t);e?this.setData({countDownTime:e}):(this.changeShowTips(this.data.tipsPopList,this.data.tipsJumpList),n&&clearInterval(n),n=null)},changeShowTips:function(t,i){var s=!1,o=!1;t&&t.length?s=!0:i&&i.length&&(o=!0),s||o||this.triggerEvent("closeTips");var n=e(e({},this.data.tipsData),{},{showNoticeTips:s,showVoucherTips:!1});this.setData({showNoticeTips:s,showJumpTips:o,showVoucherTips:!1,tipsData:n}),this.triggerEvent("setTipsData",n)},getTimeInfo:function(t){var e=(0,o.getLeftTimer)(t);if(e){var i=e.days,s=e.hours,n=e.minutes,a=e.seconds;if(i&&i>0)return"".concat(i,"天").concat(s,"小时").concat(n,"分").concat(a,"秒");if(s&&s>0)return"".concat(s,"小时").concat(n,"分").concat(a,"秒");if(n&&n>0)return"".concat(n,"分").concat(a,"秒");if(a&&a>0)return"".concat(a,"秒")}return null},clickItem:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{currentTarget:{dataset:{}}},e=t.currentTarget.dataset,s=e.id,o=e.title;i.default.trafficModuleClick("b_traffic_ikzqooby_mc",{exchange_resource_id:s,message:o,tips_type:"tipsPopList"}),this.triggerEvent("showEdidemicPolicyModal")},clickJumpTips:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{currentTarget:{dataset:{}}},e=t.currentTarget.dataset,o=e.content,n=e.id,a=e.title;i.default.trafficModuleClick("b_traffic_ikzqooby_mc",{exchange_resource_id:n,message:a,tips_type:"tipsJumpList"}),(0,s.jumpToNativeOrH5)(o)},clickVoucherTips:function(){var t=(this.data.tipsCouponRemind||{}).discountAmount;i.default.trafficModuleClick("b_traffic_ikzqooby_mc",{exchange_resource_id:"",message:"您有一张".concat(t,"元优惠券"),tips_type:"couponRemind"});var s=e(e({},this.data.modalData),{},{rightBtnText:"知道了",modalTitle:"优惠券到期提醒",isShow:!0}),o=e(e({},this.data.currentTip),{},{title:"优惠券到期提醒"});this.setData({modalData:s,currentTip:o}),this.triggerEvent("setModalData",s),this.triggerEvent("setCurrentTip",o)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/niche/index.js'});require("bus-miniprogram/components/niche/index.js");$gwx72_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_7 || [];
function gz$gwx72_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data-image'])
Z([3,'https://p1.meituan.net/travelcube/85faa7cc515c1f23ad356563f682ecfa28909.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_7=true;
var x=['./bus-miniprogram/components/no-data/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_7_1()
var lOD=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/no-data/index.wxml'] = [$gwx72_XC_7, './bus-miniprogram/components/no-data/index.wxml'];else __wxAppCode__['bus-miniprogram/components/no-data/index.wxml'] = $gwx72_XC_7( './bus-miniprogram/components/no-data/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/no-data/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/no-data/index.js";define("bus-miniprogram/components/no-data/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},noDataTips:{type:String,value:""}},data:{selector:"#no-data"},methods:{}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/no-data/index.js'});require("bus-miniprogram/components/no-data/index.js");$gwx72_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_8 || [];
function gz$gwx72_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z(z[0])
Z([[7],[3,'noticeModalData']])
Z([3,'position: relative;'])
Z([3,'scroll'])
Z([3,'scrollToBottom'])
Z([1,false])
Z([1,true])
Z([[7],[3,'scrollViewHeight']])
Z([3,'true'])
Z(z[7])
Z([a,[3,'height: '],[[7],[3,'autoHeight']]])
Z(z[6])
Z([3,'notice-item'])
Z([3,'notice-item-0'])
Z([[7],[3,'canReturnTicket']])
Z([[2,'==='],[[6],[[7],[3,'departureStationInfo']],[3,'stationType']],[1,1]])
Z([[2,'&&'],[[7],[3,'newRefundInfo']],[[2,'>'],[[6],[[7],[3,'newRefundInfo']],[3,'length']],[1,0]]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'newRefundInfo']])
Z(z[18])
Z([[6],[[7],[3,'item']],[3,'titleSecondStr']])
Z(z[13])
Z([3,'notice-item-1'])
Z(z[16])
Z([[7],[3,'canChangeTicket']])
Z(z[26])
Z(z[13])
Z([3,'notice-item-3'])
Z(z[16])
Z([[6],[[7],[3,'departureStationInfo']],[3,'stationAddress']])
Z([[2,'!=='],[[6],[[7],[3,'departureStationInfo']],[3,'stationType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_8=true;
var x=['./bus-miniprogram/components/notice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_8_1()
var tQD=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'modalData',1,'style',2],[],e,s,gg)
var eRD=_mz(z,'scroll-view',['bindscroll',4,'bindscrolltolower',1,'bounces',2,'enhanced',3,'scrollIntoView',4,'scrollY',5,'showScrollbar',6,'style',7,'throttle',8],[],e,s,gg)
var bSD=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,15,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
var oVD=_v()
_(xUD,oVD)
if(_oz(z,16,e,s,gg)){oVD.wxVkey=1
}
var fWD=_v()
_(xUD,fWD)
if(_oz(z,17,e,s,gg)){fWD.wxVkey=1
var cXD=_v()
_(fWD,cXD)
var hYD=function(c1D,oZD,o2D,gg){
var a4D=_v()
_(o2D,a4D)
if(_oz(z,22,c1D,oZD,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
return o2D
}
cXD.wxXCkey=2
_2z(z,20,hYD,e,s,gg,cXD,'item','index','index')
}
oVD.wxXCkey=1
fWD.wxXCkey=1
_(oTD,xUD)
}
else{oTD.wxVkey=2
}
oTD.wxXCkey=1
_(eRD,bSD)
var t5D=_mz(z,'view',['class',23,'id',1],[],e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,25,e,s,gg)){e6D.wxVkey=1
var b7D=_v()
_(e6D,b7D)
if(_oz(z,26,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,27,e,s,gg)){o8D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
}
else{e6D.wxVkey=2
}
e6D.wxXCkey=1
_(eRD,t5D)
var x9D=_mz(z,'view',['class',28,'id',1],[],e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,30,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,31,e,s,gg)){fAE.wxVkey=1
var cBE=_v()
_(fAE,cBE)
if(_oz(z,32,e,s,gg)){cBE.wxVkey=1
}
cBE.wxXCkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(eRD,x9D)
_(tQD,eRD)
_(r,tQD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/notice/index.wxml'] = [$gwx72_XC_8, './bus-miniprogram/components/notice/index.wxml'];else __wxAppCode__['bus-miniprogram/components/notice/index.wxml'] = $gwx72_XC_8( './bus-miniprogram/components/notice/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/notice/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/notice/index.js";define("bus-miniprogram/components/notice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../utils/util")),n=require("../../utils/tools"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),o=[[0,1],[2,3,4],[5]],r=getApp();Component({properties:{noticeModalData:{type:Object,value:{},observer:function(){this.initScrollViewHeight(),this.initNavigationTabIndex()}},tabIndex:{type:Number,value:-1},maxLimit:{type:Number,value:3},refundInformation:{type:Array,value:[],observer:function(){this.initRefundInformation()}},canReturnTicket:{type:Boolean,value:!1},returnTicketTimeLimitTip:{type:String,value:"",observer:function(){this.initReturnTicketTimeLimitTip()}},canChangeTicket:{type:Boolean,value:!1},changeTicketTimeLimitTip:{type:String,value:"",observer:function(){this.initChangeTicketTimeLimitTip()}},departureStationInfo:{type:Object,value:{},observer:function(){this.initCanJumpToStation(),this.initPhoneNumber()}},scrollView:{type:String,value:""},closeNoticeModalByself:{type:Boolean,value:!1}},data:{selector:"#notice",scrollViewHeight:"",autoHeight:"100vh",newRefundInfo:"",newReturnTicketTip:"",newChangeTicketTip:"",noticeItemBottoms:[],canJumpToStation:!1,navigationTabIndex:0,phoneNumberList:[]},pageLifetimes:{resize:function(){this.initHeight()}},lifetimes:{attached:function(){this.initHeight()}},observers:{"noticeModalData.isShow":function(t){t&&this.initHeight()}},methods:{initHeight:function(){var t=r.globalData.windowHeight,e=void 0===t?n.systemInfo.windowHeight:t;this.comp?this.setData({autoHeight:.7*e-50+"px",scrollViewHeight:""}):this.setData({autoHeight:.7*e-50+"px"}),this.initNoticeItem()},closeModal:function(){this.data.closeNoticeModalByself&&(this.setData({scrollViewHeight:""}),this.triggerEvent("closeNoticeModal"))},initScrollViewHeight:function(){this.setData({scrollViewHeight:this.data.scrollView})},initRefundInformation:function(){var t=this.data.refundInformation||[];if(t&&t.length){var i=t.map((function(t){return t.priceStr?e(e({},t),{},{priceStr:t.priceStr.replace(new RegExp("约(.*?)元","g"),'约 <span style="color:#E3B000">$1</span> 元')}):t}));this.setData({newRefundInfo:i})}},initReturnTicketTimeLimitTip:function(){var t=this.data.returnTicketTimeLimitTip;if(t){var e=t.replace(/([0-9]+\u5c0f\u65f6([0-9]+\u5206)?|[0-9]+\u5206\u949f)/g,'<span style="color:#E3B000">$&</span>');this.setData({newReturnTicketTip:e})}},initChangeTicketTimeLimitTip:function(){var t=this.data.changeTicketTimeLimitTip;if(t){var e=t.replace(/([0-9]+\u5c0f\u65f6([0-9]+\u5206)?|[0-9]+\u5206\u949f)/g,'<span style="color:#E3B000">$&</span>');this.setData({newChangeTicketTip:e})}},initCanJumpToStation:function(){var t=this.data.departureStationInfo,e=i.default.isValidStationInfo(t);this.setData({canJumpToStation:e})},initPhoneNumber:function(){var t=this.data.departureStationInfo;this.setData({phoneNumberList:t&&t.phoneNumber&&t.phoneNumber.split(/、|，|\/|,|;|；/)||[]})},call:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).number;a.makePhoneCall({phoneNumber:e||""})},initNavigationTabIndex:function(){var t=this.getNavigationTabIndexByTabIndex(this.data.tabIndex);this.setData({navigationTabIndex:t})},getNavigationTabIndexByTabIndex:function(t){var e=o.findIndex((function(e){return e.indexOf(t)>-1}));return e>0?e:0},getTabIndexByNavigationTabIndex:function(t){return t>=0&&t<=2?o[t][0]:0},clickTab:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).value,i=this.getTabIndexByNavigationTabIndex(e);this.setData({navigationTabIndex:Number(e),scrollViewHeight:"notice-item-"+Number(i)})},goStationPage:function(){this.triggerEvent("goStationPage")},initNoticeItem:function(){var t=this,e=0,i=setInterval((function(){e++,t.getNoticeItemHeight().then((function(n){if(n&&n.length&&((r=n)&&r.length&&r.every((function(t){return 0!==t})))){var a=o.map((function(t){return n[t[t.length-1]]}));return t.setData({noticeItemBottoms:a}),void clearInterval(i)}var r;e>20&&clearInterval(i)})).catch((function(){e>20&&clearInterval(i)}))}),50)},getNoticeItemHeight:function(){var t=this;return new Promise((function(e,i){var n=t.createSelectorQuery();n?n.selectAll(".notice-item").boundingClientRect((function(t){var i=[];t.length>1&&t.forEach((function(e){var n=e.bottom-t[0].top;i.push(n)})),e(i)})).exec():i()}))},scroll:function(t){var e=t.detail,i=e.scrollTop,n=e.deltaY,a=this.data.noticeItemBottoms,o=this.data.navigationTabIndex;n<0&&i>a[o]&&this.setData({navigationTabIndex:o+1<a.length?o+1:a.length-1}),n>0&&i<a[o-1]-50&&this.setData({navigationTabIndex:o-1>0?o-1:0})},scrollToBottom:function(){this.setData({navigationTabIndex:this.data.noticeItemBottoms.length-1})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/notice/index.js'});require("bus-miniprogram/components/notice/index.js");$gwx72_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_9 || [];
function gz$gwx72_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'confirmBtnHandle'])
Z([[7],[3,'scheduleTypeModalData']])
Z([3,'schedule-type-container'])
Z([3,'schedule-item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'scheduleType']],[1,1]])
Z([3,'station-icon'])
Z([3,'https://p1.meituan.net/travelcube/7cba41926edc93c4007a527fabffc9532412.png'])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/dee3645c74ac2580939b18783d3f0d323052.png'])
Z([3,'icon-bottom-arrow-line'])
Z([3,'https://p1.meituan.net/travelcube/599974761dbb6e891f60b9321144cee51909.png'])
Z([3,'note'])
Z([[7],[3,'scheduleTypeNoteArr']])
Z([3,'index'])
Z([[2,'>'],[[6],[[7],[3,'scheduleTypeNoteArr']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_9=true;
var x=['./bus-miniprogram/components/schedule-type-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_9_1()
var oDE=_mz(z,'half-modal',['bind:rightbtnhandler',0,'modalData',1],[],e,s,gg)
var cEE=_n('view')
_rz(z,cEE,'class',2,e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',3,e,s,gg)
var lGE=_n('view')
var aHE=_v()
_(lGE,aHE)
if(_oz(z,4,e,s,gg)){aHE.wxVkey=1
var tIE=_n('view')
var eJE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(tIE,eJE)
var bKE=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(tIE,bKE)
_(aHE,tIE)
}
else{aHE.wxVkey=2
}
aHE.wxXCkey=1
aHE.wxXCkey=3
_(oFE,lGE)
var oLE=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oFE,oLE)
_(cEE,oFE)
var xME=_v()
_(cEE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
if(_oz(z,14,cPE,fOE,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
return hQE
}
xME.wxXCkey=2
_2z(z,12,oNE,e,s,gg,xME,'note','index','index')
_(oDE,cEE)
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/schedule-type-modal/index.wxml'] = [$gwx72_XC_9, './bus-miniprogram/components/schedule-type-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/components/schedule-type-modal/index.wxml'] = $gwx72_XC_9( './bus-miniprogram/components/schedule-type-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/schedule-type-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/schedule-type-modal/index.js";define("bus-miniprogram/components/schedule-type-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../common/lx"));Component({properties:{scheduleTypeModalData:{type:Object,value:{}},item:{type:Object,value:{}},scheduleTypeMap:{type:Object,value:{}}},observers:{"item.specialScheduleType":function(e){e&&this.initScheduleTypeContent(e)}},data:{scheduleTypeNoteArr:[]},methods:{initScheduleTypeContent:function(e){var t=this,r=(e&&e.split(",")||[]).map((function(e){var r=t.data.item,a=t.data.scheduleTypeMap[e].note,i=t.data.scheduleTypeMap[e].backupNote;if("1"===e)a=r.startDepartureTimeStr&&r.lastDepartureTimeStr?(a=a.replace("startDepartureTimeStr",r.startDepartureTimeStr)).replace("lastDepartureTimeStr",r.lastDepartureTimeStr):r.lastDepartureTimeStr?a.replace("startDepartureTimeStr-lastDepartureTimeStr",r.lastDepartureTimeStr+"前"):i;else if("3"===e)if(r.transferStationInfoList){var p=r.transferStationInfoList.map((function(e){return e.name}));a=a.replace("transferStationInfoList",p.join("、"))}else a=i;return a}));this.setData({scheduleTypeNoteArr:r})},confirmBtnHandle:function(){var t=(this.data.scheduleTypeModalData||{}).modalTitle,r=void 0===t?"":t;e.default.trafficModuleClick("b_traffic_ccg82wbo_mc",{bus_type:r.split("/").join(",")}),this.triggerEvent("confirmScheduleType")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/schedule-type-modal/index.js'});require("bus-miniprogram/components/schedule-type-modal/index.js");$gwx72_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_10 || [];
function gz$gwx72_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'nowIndex']]])
Z([3,'closeTip'])
Z([a,[3,'tip-box '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'position']],[3,'textAlign']],[1,'right']],[1,'icon-right'],[1,'']]])
Z([a,[3,'top: '],[[6],[[7],[3,'position']],[3,'top']],[3,'; left: '],[[6],[[7],[3,'position']],[3,'left']]])
Z([3,'tip-arrow-icon'])
Z([3,'https://p1.meituan.net/travelcube/965f776a7d19f12b6ff4b32d072898b8736.png@27w_12h_80q'])
Z([3,'tip-close-icon'])
Z([3,'https://p0.meituan.net/travelcube/debc19fc54ce6d84a1839235ade4bfe3685.png@24w_24h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_10=true;
var x=['./bus-miniprogram/components/tip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_10_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
var aVE=_mz(z,'view',['catchtap',1,'class',1,'style',2],[],e,s,gg)
var tWE=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aVE,tWE)
var eXE=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(aVE,eXE)
_(lUE,aVE)
}
lUE.wxXCkey=1
lUE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/tip/index.wxml'] = [$gwx72_XC_10, './bus-miniprogram/components/tip/index.wxml'];else __wxAppCode__['bus-miniprogram/components/tip/index.wxml'] = $gwx72_XC_10( './bus-miniprogram/components/tip/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/tip/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/tip/index.js";define("bus-miniprogram/components/tip/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1},text:{type:String,value:""},position:{type:Object,value:{top:"0rpx",left:"0rpx",textAlign:"left"}},index:{type:Number,value:-1},nowIndex:{type:Number,value:-1}},data:{selector:"#tip"},methods:{closeTip:function(){this.triggerEvent("closeTip")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/tip/index.js'});require("bus-miniprogram/components/tip/index.js");$gwx72_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_11 || [];
function gz$gwx72_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'coupon-image-container'])
Z([3,'coupon-image-background'])
Z([[2,'&&'],[[7],[3,'issueCouponInfo']],[[6],[[7],[3,'issueCouponInfo']],[3,'imageUrl']]])
Z([3,'coupon-image'])
Z([[6],[[7],[3,'issueCouponInfo']],[3,'imageUrl']])
Z([[2,'||'],[[2,'&&'],[[7],[3,'issueCouponInfo']],[[2,'!'],[[6],[[7],[3,'issueCouponInfo']],[3,'imageUrl']]]],[[2,'!'],[[7],[3,'issueCoouponInfo']]]])
Z([[7],[3,'isShowCouponBtn']])
Z([3,'closeDialog'])
Z([3,'close-image'])
Z([3,'https://p0.meituan.net/travelcube/b10a7387a9edb865fa93e3548bc26a733699.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_11=true;
var x=['./bus-miniprogram/components/voucher-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_11_1()
var oZE=_v()
_(r,oZE)
if(_oz(z,0,e,s,gg)){oZE.wxVkey=1
var x1E=_n('view')
_rz(z,x1E,'class',1,e,s,gg)
var o2E=_n('view')
_rz(z,o2E,'class',2,e,s,gg)
var f3E=_v()
_(o2E,f3E)
if(_oz(z,3,e,s,gg)){f3E.wxVkey=1
var o6E=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(f3E,o6E)
}
var c4E=_v()
_(o2E,c4E)
if(_oz(z,6,e,s,gg)){c4E.wxVkey=1
var c7E=_n('slot')
_(c4E,c7E)
}
var h5E=_v()
_(o2E,h5E)
if(_oz(z,7,e,s,gg)){h5E.wxVkey=1
}
f3E.wxXCkey=1
f3E.wxXCkey=3
c4E.wxXCkey=1
h5E.wxXCkey=1
_(x1E,o2E)
var o8E=_mz(z,'image',['catchtap',8,'class',1,'src',2],[],e,s,gg)
_(x1E,o8E)
_(oZE,x1E)
}
oZE.wxXCkey=1
oZE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/voucher-dialog/index.wxml'] = [$gwx72_XC_11, './bus-miniprogram/components/voucher-dialog/index.wxml'];else __wxAppCode__['bus-miniprogram/components/voucher-dialog/index.wxml'] = $gwx72_XC_11( './bus-miniprogram/components/voucher-dialog/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/voucher-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/voucher-dialog/index.js";define("bus-miniprogram/components/voucher-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isShow:{type:Boolean,value:!1},issueCouponInfo:{type:Object,value:null},isShowCouponBtn:{type:Boolean,value:!0}},data:{},methods:{closeDialog:function(){this.triggerEvent("closeDialog")},receiveCoupon:function(){this.triggerEvent("receiveCoupon")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/voucher-dialog/index.js'});require("bus-miniprogram/components/voucher-dialog/index.js");$gwx72_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_12 || [];
function gz$gwx72_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeXproductDesc'])
Z(z[0])
Z([[7],[3,'xproductDescModalData']])
Z([3,'true'])
Z([3,'max-height: 70vh;'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_12=true;
var x=['./bus-miniprogram/components/xproduct-desc/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_12_1()
var a0E=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'modalData',1],[],e,s,gg)
var tAF=_mz(z,'scroll-view',['scrollY',3,'style',1,'throttle',2],[],e,s,gg)
_(a0E,tAF)
_(r,a0E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/xproduct-desc/index.wxml'] = [$gwx72_XC_12, './bus-miniprogram/components/xproduct-desc/index.wxml'];else __wxAppCode__['bus-miniprogram/components/xproduct-desc/index.wxml'] = $gwx72_XC_12( './bus-miniprogram/components/xproduct-desc/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/xproduct-desc/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/xproduct-desc/index.js";define("bus-miniprogram/components/xproduct-desc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{xproductDescModalData:{type:Object,value:{}},xproductDesc:{type:String,value:""}},options:{},data:{},lifetimes:{},methods:{closeXproductDesc:function(){this.triggerEvent("closeXproductDesc")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/xproduct-desc/index.js'});require("bus-miniprogram/components/xproduct-desc/index.js");$gwx72_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_13 || [];
function gz$gwx72_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getDiscount'])
Z([[7],[3,'xproductModalData']])
Z([3,'index'])
Z([3,'xproduct'])
Z([[7],[3,'ejectList']])
Z(z[2])
Z([3,'showXproductListDesc'])
Z([3,'xproduct-item-wenhao-image'])
Z([[7],[3,'xproduct']])
Z([3,'https://p0.meituan.net/travelcube/d6479b616f9b6d263fdb262334d1a3f11446.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_13=true;
var x=['./bus-miniprogram/components/xproduct-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_13_1()
var bCF=_mz(z,'half-modal',['bind:rightbtnhandler',0,'modalData',1],[],e,s,gg)
var oDF=_v()
_(bCF,oDF)
var xEF=function(fGF,oFF,cHF,gg){
var oJF=_mz(z,'image',['catchtap',6,'class',1,'data-xproduct',2,'src',3],[],fGF,oFF,gg)
_(cHF,oJF)
return cHF
}
oDF.wxXCkey=4
_2z(z,4,xEF,e,s,gg,oDF,'xproduct','index','index')
_(r,bCF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/xproduct-list/index.wxml'] = [$gwx72_XC_13, './bus-miniprogram/components/xproduct-list/index.wxml'];else __wxAppCode__['bus-miniprogram/components/xproduct-list/index.wxml'] = $gwx72_XC_13( './bus-miniprogram/components/xproduct-list/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/xproduct-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/xproduct-list/index.js";define("bus-miniprogram/components/xproduct-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{xproductModalData:{type:Object,value:{}},xproductList:{type:Array,value:[],observer:function(){this.getEjectList()}},ejectCategoryId:{type:Number,value:0}},data:{ejectList:[]},methods:{showXproductListDesc:function(t){this.triggerEvent("showXproductListDesc",t.currentTarget.dataset)},getDiscount:function(){this.triggerEvent("getDiscount")},getEjectList:function(){var t=this;this.data.ejectCategoryId?this.setData({ejectList:this.data.xproductList.filter((function(e){return e.categoryId===t.data.ejectCategoryId})).slice(0,1)}):this.setData({ejectList:this.data.xproductList})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/xproduct-list/index.js'});require("bus-miniprogram/components/xproduct-list/index.js");$gwx72_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_14 || [];
function gz$gwx72_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'_xproductList']],[3,'length']],[1,0]])
Z([3,'xproduct-view'])
Z([3,'xproduct-title-image'])
Z([3,'https://p0.meituan.net/travelcube/f3f0a6afeb978ccc292ed67d3cbe22784442.png'])
Z([3,'index'])
Z([3,'xproduct'])
Z([[7],[3,'_xproductList']])
Z(z[4])
Z([3,'xproduct-li'])
Z([3,'showXproductDesc'])
Z([3,'xproduct-item-wenhao-image'])
Z([[7],[3,'xproduct']])
Z([3,'https://p0.meituan.net/travelcube/d6479b616f9b6d263fdb262334d1a3f11446.png'])
Z([3,'xproduct-item xproduct-item-right'])
Z([[2,'!=='],[[6],[[7],[3,'xproduct']],[3,'showPrice']],[[6],[[7],[3,'xproduct']],[3,'price']]])
Z([3,'selectXproduct'])
Z([3,'xproduct-item-select-image'])
Z([[7],[3,'index']])
Z([[2,'?:'],[[6],[[7],[3,'xproduct']],[3,'select']],[[7],[3,'selectImage']],[[7],[3,'unSelectImage']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'xproduct']],[3,'select']]],[[6],[[7],[3,'xproduct']],[3,'bubbleBox']]])
Z(z[19])
Z([3,'bubble-image'])
Z([3,'https://p1.meituan.net/travelcube/fedd52f5bf7629a44032ecba75ecfd95810.png'])
Z([[7],[3,'isAutomaticEject']])
Z([3,'getDiscount'])
Z([3,'showXproductListDesc'])
Z([[7],[3,'ejectCategoryId']])
Z(z[6])
Z([[7],[3,'xproductModalData']])
Z([3,'closeXproductDesc'])
Z([[7],[3,'xproductDesc']])
Z([[7],[3,'xproductDescModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_14=true;
var x=['./bus-miniprogram/components/xproduct/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_14_1()
var oLF=_v()
_(r,oLF)
if(_oz(z,0,e,s,gg)){oLF.wxVkey=1
var aNF=_n('view')
_rz(z,aNF,'class',1,e,s,gg)
var tOF=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(aNF,tOF)
var ePF=_v()
_(aNF,ePF)
var bQF=function(xSF,oRF,oTF,gg){
var cVF=_n('li')
_rz(z,cVF,'class',8,xSF,oRF,gg)
var cYF=_mz(z,'image',['catchtap',9,'class',1,'data-xproduct',2,'src',3],[],xSF,oRF,gg)
_(cVF,cYF)
var oZF=_n('view')
_rz(z,oZF,'class',13,xSF,oRF,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,14,xSF,oRF,gg)){l1F.wxVkey=1
}
var a2F=_mz(z,'image',['catchtap',15,'class',1,'data-index',2,'src',3],[],xSF,oRF,gg)
_(oZF,a2F)
l1F.wxXCkey=1
_(cVF,oZF)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,19,xSF,oRF,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(cVF,oXF)
if(_oz(z,20,xSF,oRF,gg)){oXF.wxVkey=1
var t3F=_mz(z,'image',['class',21,'src',1],[],xSF,oRF,gg)
_(oXF,t3F)
}
hWF.wxXCkey=1
oXF.wxXCkey=1
oXF.wxXCkey=3
_(oTF,cVF)
return oTF
}
ePF.wxXCkey=4
_2z(z,6,bQF,e,s,gg,ePF,'xproduct','index','index')
_(oLF,aNF)
}
var lMF=_v()
_(r,lMF)
if(_oz(z,23,e,s,gg)){lMF.wxVkey=1
var e4F=_mz(z,'xproduct-list',['bind:getDiscount',24,'bind:showXproductListDesc',1,'ejectCategoryId',2,'xproductList',3,'xproductModalData',4],[],e,s,gg)
_(lMF,e4F)
}
var b5F=_mz(z,'xproduct-desc',['bind:closeXproductDesc',29,'xproductDesc',1,'xproductDescModalData',2],[],e,s,gg)
_(r,b5F)
oLF.wxXCkey=1
oLF.wxXCkey=3
lMF.wxXCkey=1
lMF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/xproduct/index.wxml'] = [$gwx72_XC_14, './bus-miniprogram/components/xproduct/index.wxml'];else __wxAppCode__['bus-miniprogram/components/xproduct/index.wxml'] = $gwx72_XC_14( './bus-miniprogram/components/xproduct/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/xproduct/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/xproduct/index.js";define("bus-miniprogram/components/xproduct/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/defineProperty"),e=t(require("../../common/lx")),o=require("../../config/business");Component({properties:{xproductList:{type:Array,value:[]},buyProportion:{type:String,value:[]},isAutomaticEject:{type:Boolean,value:!0},ejectCategoryId:{type:Number,value:0,observer:function(){this.getXproductModalData()}}},data:{_xproductList:[],_buyProportion:"",currentXproduct:[],xproductDesc:"",isShowXproductModalData:!1,unSelectImage:"https://p1.meituan.net/travelcube/9449798500f690859186b79d45e8c9a11087.png",selectImage:"https://p0.meituan.net/travelcube/de61da70396f95b4cc8e143fadfeeed01401.png",xproductModalData:{rightBtnText:"领取优惠",modalTitle:"恭喜获得专享优惠",isShow:!1,showCloseBtn:!0},xproductDescModalData:{rightBtnText:"我知道了",modalTitle:"",isShow:!1,showCloseBtn:!0,isCatchClose:!0}},observers:{xproductList:function(t){this.setData({_xproductList:t}),t.length>0&&this.setData({xproductModalData:Object.assign(this.data.xproductModalData,{isShow:!0})})},buyProportion:function(t){this.setData({_buyProportion:t})}},methods:{selectXproduct:function(t){var a=t.currentTarget.dataset.index;this.chooseXproduct(a)},chooseXproduct:function(t){var a=this.data._xproductList[t],s=this.data._xproductList;s.splice(t,1,Object.assign(a,{select:!a.select})),a.categoryId===o.XPRODUCT_TYPE.FREE&&e.default.trafficModuleClick("b_traffic_d00a76h1_mc"),a.categoryId===o.XPRODUCT_TYPE.DISCOUNT&&e.default.trafficModuleClick("b_traffic_qlrxgebs_mc",{type:a.select?1:0}),this.setData({_xproductList:s,currentXproduct:this.data._xproductList.filter((function(t){return t.select}))}),this.triggerEvent("chooseXproduct",this.data.currentXproduct)},showXproductDesc:function(t){var a=t.currentTarget.dataset.xproduct;a&&a.categoryId===o.XPRODUCT_TYPE.FREE||this.setData({xproductDesc:a.useDesc,xproductDescModalData:Object.assign(this.data.xproductDescModalData,{modalTitle:a.title+"使用说明",isShow:!0})})},showXproductListDesc:function(t){var a=t.detail.xproduct;this.setData({xproductDesc:a.useDesc,xproductDescModalData:Object.assign(this.data.xproductDescModalData,{modalTitle:a.title+"使用说明",isShow:!0}),isShowXproductModalData:!0,xproductModalData:Object.assign(this.data.xproductModalData,{isShow:!1})})},getDiscount:function(){this.setData({xproductModalData:Object.assign(this.data.xproductModalData,{isShow:!1})});var t=this.data.ejectCategoryId,a=0;this.data._xproductList.find((function(e,o){return e.categoryId===t&&(a=o),e.categoryId===t})),this.chooseXproduct(a)},closeXproductDesc:function(){this.data.isShowXproductModalData&&this.setData({isShowXproductModalData:!this.data.isShowXproductModalData,xproductModalData:Object.assign(this.data.xproductModalData,{isShow:!0})}),this.setData({xproductDescModalData:Object.assign(this.data.xproductDescModalData,{isShow:!1})})},getXproductModalData:function(){this.data.ejectCategoryId===o.XPRODUCT_TYPE.DISCOUNT&&this.setData(a(a({},"xproductModalData.rightBtnText","领取优惠"),"xproductModalData.modalTitle","恭喜获得专享优惠")),this.data.ejectCategoryId===o.XPRODUCT_TYPE.FREE&&this.setData(a(a({},"xproductModalData.rightBtnText","我要中免单"),"xproductModalData.modalTitle","恭喜获得100%中奖机会"))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/xproduct/index.js'});require("bus-miniprogram/components/xproduct/index.js");$gwx72_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_15 || [];
function gz$gwx72_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t l-b coach-container'])
Z([3,'selectedAlternativeCoach'])
Z([3,'alternative-coach-check'])
Z([[2,'?:'],[[7],[3,'checked']],[1,'https://p0.meituan.net/travelcube/3f51db2399dc0bd90c42cf03ef230a441095.png@44w_44h_80q'],[1,'https://p0.meituan.net/travelcube/f34ab083edc2d70489da23314d807869890.png@45w_44h_80q']])
Z([[2,'!'],[[7],[3,'checked']]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_15=true;
var x=['./bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_15_1()
var x7F=_n('view')
_rz(z,x7F,'class',0,e,s,gg)
var c0F=_mz(z,'image',['bindtap',1,'class',1,'src',2],[],e,s,gg)
_(x7F,c0F)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,4,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,5,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(r,x7F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'] = [$gwx72_XC_15, './bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/alternative-coach/index.wxml'] = $gwx72_XC_15( './bus-miniprogram/pages/buy/components/alternative-coach/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/alternative-coach/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/alternative-coach/index.js";define("bus-miniprogram/pages/buy/components/alternative-coach/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{alternativeSchedule:{type:Object,observer:function(){this.initData()}}},data:{prevStr:"",timeStr:"",postStr:"",checked:!1},lifetimes:{ready:function(){this.initData()}},methods:{initData:function(){var t=new RegExp("(".concat(this.data.alternativeSchedule&&this.data.alternativeSchedule.titleReplaceText,")"),"g"),e=this.data.alternativeSchedule&&this.data.alternativeSchedule.title&&this.data.alternativeSchedule.title.split(t)||[];this.setData({prevStr:e[0]||"",timeStr:e[1]||"",postStr:e[2]||""})},selectedAlternativeCoach:function(){this.setData({checked:!this.data.checked}),this.triggerEvent("selectedAlternativeCoach",this.data.checked)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/alternative-coach/index.js'});require("bus-miniprogram/pages/buy/components/alternative-coach/index.js");$gwx72_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_16 || [];
function gz$gwx72_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'activeInfo']])
Z([3,'closeVoucher'])
Z([3,'selectedVoucher'])
Z([3,'successVoucher'])
Z([[7],[3,'validatePassengerNum']])
Z([[7],[3,'voucherList']])
Z([[7],[3,'voucherModalData']])
Z([3,'showOrderDetailModal'])
Z([3,'buy-bottom'])
Z([[2,'||'],[[2,'==='],[[7],[3,'validatePassengerNum']],[1,0]],[[7],[3,'isMobileErr']]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'validatePassengerNum']],[1,0]],[[2,'!'],[[7],[3,'isMobileErr']]]])
Z([3,'buy-bottomcell-link-black'])
Z([3,'https://p0.meituan.net/travelcube/d1a60caaf43369155d39d9239f2658761078.png@30w_30h_80q'])
Z([[7],[3,'orderdetailModalData']])
Z([3,'price-detail-list'])
Z([[2,'>'],[[6],[[7],[3,'currentBus']],[3,'ticketPrice']],[1,0]])
Z([[2,'>'],[[7],[3,'preferentialPrice']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'currentBus']],[3,'serviceFee']],[1,0]])
Z([[2,'&&'],[[7],[3,'defaultInsurance']],[[6],[[7],[3,'defaultInsurance']],[3,'checked']]])
Z([[2,'>'],[[7],[3,'xProductReducedPrice']],[1,0]])
Z(z[17])
Z([[6],[[7],[3,'confirmOrderModalData']],[3,'isShow']])
Z([3,'submitValidatedOrder'])
Z([[7],[3,'confirmOrderModalData']])
Z([[7],[3,'currentBus']])
Z([[7],[3,'formDateWeek']])
Z([[7],[3,'mobile']])
Z([[7],[3,'selectedPassengerList']])
Z([[7],[3,'submitOrderPassengerAffirmRemind']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_16=true;
var x=['./bus-miniprogram/pages/buy/components/bottom/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_16_1()
var cCG=_mz(z,'voucher',['activeInfo',0,'bind:closeVoucher',1,'bind:selectedVoucher',1,'bind:successVoucher',2,'validatePassengerNum',3,'voucherList',4,'voucherModalData',5],[],e,s,gg)
_(r,cCG)
var oDG=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,9,e,s,gg)){lEG.wxVkey=1
}
var aFG=_v()
_(oDG,aFG)
if(_oz(z,10,e,s,gg)){aFG.wxVkey=1
var tGG=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(aFG,tGG)
}
lEG.wxXCkey=1
aFG.wxXCkey=1
aFG.wxXCkey=3
_(r,oDG)
var eHG=_n('half-modal')
_rz(z,eHG,'modalData',13,e,s,gg)
var oJG=_n('ul')
_rz(z,oJG,'class',14,e,s,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,15,e,s,gg)){xKG.wxVkey=1
}
var oLG=_v()
_(oJG,oLG)
if(_oz(z,16,e,s,gg)){oLG.wxVkey=1
}
var fMG=_v()
_(oJG,fMG)
if(_oz(z,17,e,s,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oJG,cNG)
if(_oz(z,18,e,s,gg)){cNG.wxVkey=1
}
var hOG=_v()
_(oJG,hOG)
if(_oz(z,19,e,s,gg)){hOG.wxVkey=1
}
xKG.wxXCkey=1
oLG.wxXCkey=1
fMG.wxXCkey=1
cNG.wxXCkey=1
hOG.wxXCkey=1
_(eHG,oJG)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,20,e,s,gg)){bIG.wxVkey=1
}
bIG.wxXCkey=1
_(r,eHG)
var oBG=_v()
_(r,oBG)
if(_oz(z,21,e,s,gg)){oBG.wxVkey=1
var oPG=_mz(z,'confirm-order-modal',['bind:submitValidatedOrder',22,'confirmOrderModalData',1,'currentBus',2,'formDateWeek',3,'mobile',4,'selectedPassengerList',5,'submitOrderPassengerAffirmRemind',6],[],e,s,gg)
_(oBG,oPG)
}
oBG.wxXCkey=1
oBG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/bottom/index.wxml'] = [$gwx72_XC_16, './bus-miniprogram/pages/buy/components/bottom/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/bottom/index.wxml'] = $gwx72_XC_16( './bus-miniprogram/pages/buy/components/bottom/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/bottom/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/bottom/index.js";define("bus-miniprogram/pages/buy/components/bottom/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{voucherList:{type:Array,value:[]},activeInfo:{type:Object,value:{}},voucherModalData:{type:Object,value:{rightBtnText:"确定",modalTitle:"选择抵用券",isShow:!1,isCatchClose:!0}},voucherCurrent:{type:Object,value:{}},totalPrice:{type:Number,value:0},preferentialPrice:{type:Number,value:0},orderdetailModalData:{type:Object,value:{rightBtnText:"确定",modalTitle:"金额明细",isShow:!1,isTips:!0}},currentBus:{type:Object,value:{}},currentXproduct:{type:Array,value:[]},defaultInsurance:{type:Object,value:{}},isMobileErr:{type:Boolean,value:!1},validatePassengerNum:{type:Number,value:0},singlePrice:{type:Number,value:0},selectedPassengerList:{type:Array,value:[]},formDateWeek:{type:String,value:""},mobile:{type:String,value:""},submitOrderPassengerAffirmRemind:{type:String,value:""},isOpenSubmitOrderPassengerAffirm:{type:Number,value:0},isThenLatestReturnTime:{type:Number,value:0}},data:{totalActivePrice:0,xProductReducedPrice:0,confirmOrderModalData:{leftBtnText:"取消",rightBtnText:"确认提交",modalTitle:"订单信息确认",isShow:!1,showCloseBtn:!0,isTips:!0}},observers:{currentXproduct:function(){this.getActivePrice()},preferentialPrice:function(){this.getActivePrice()}},methods:{selectedVoucher:function(e){this.triggerEvent("selectedVoucher",e.detail)},successVoucher:function(){this.triggerEvent("successVoucher")},closeVoucher:function(){this.triggerEvent("closeVoucher")},getActivePrice:function(){var e=this,t=this.data.currentXproduct.reduce((function(t,r){var i=r.issueType?1:e.data.validatePassengerNum;return t+parseFloat(r.reducedPrice)*i}),0);this.setData({totalActivePrice:this.data.preferentialPrice+t,xProductReducedPrice:t})},findXproduct:function(e,t){return e.filter((function(e){return e&&e.categoryId===t}))},showOrderDetailModal:function(){if(!(this.data.isMobileErr||0===this.data.validatePassengerNum||(e.default.trafficModuleClick("b_traffic_2tja9yg7_mc"),this.data.totalPrice<=0))){var t=this.data.orderdetailModalData;this.setData({orderdetailModalData:Object.assign(t,{isShow:!0})})}},submitOrder:function(){if(0!==this.data.validatePassengerNum&&!this.data.isMobileErr){var t=this.data,r=t.selectedPassengerList,i=void 0===r?[]:r,a=t.isOpenSubmitOrderPassengerAffirm,s=t.isThenLatestReturnTime,u=t.currentBus,c=void 0===u?{}:u;if(i.length-this.data.validatePassengerNum>0||a&&(!c.canReturnTicket||s))return e.default.trafficModuleView("b_traffic_rgkry9t1_mv"),void this.setData({confirmOrderModalData:Object.assign(this.data.confirmOrderModalData,{isShow:!0})});this.triggerEvent("submitOrder")}},submitValidatedOrder:function(){this.triggerEvent("submitValidatedOrder")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/bottom/index.js'});require("bus-miniprogram/pages/buy/components/bottom/index.js");$gwx72_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_17 || [];
function gz$gwx72_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancelOrder'])
Z([3,'submitValidatedOrder'])
Z([[7],[3,'confirmOrderModalData']])
Z([3,'margin: 12rpx 30rpx'])
Z([[7],[3,'tipsInfo']])
Z([3,'city-info'])
Z([3,'city-arrow'])
Z([3,'https://p0.meituan.net/travelcube/529a08f8d6e4b5913352c66b2ebe631a1319.png'])
Z([[2,'==='],[[6],[[7],[3,'currentBus']],[3,'scheduleType']],[1,1]])
Z([1,true])
Z([3,'max-height: calc(70vh - 296rpx); min-height: 300rpx'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_17=true;
var x=['./bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_17_1()
var oRG=_mz(z,'half-modal',['bind:leftbtnhandler',0,'bind:rightbtnhandler',1,'modalData',1],[],e,s,gg)
var lSG=_mz(z,'niche',['noticeTipStyle',3,'tipsInfo',1],[],e,s,gg)
_(oRG,lSG)
var aTG=_n('view')
_rz(z,aTG,'class',5,e,s,gg)
var eVG=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(aTG,eVG)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,8,e,s,gg)){tUG.wxVkey=1
}
tUG.wxXCkey=1
_(oRG,aTG)
var bWG=_mz(z,'scroll-view',['scrollY',9,'style',1,'throttle',2],[],e,s,gg)
_(oRG,bWG)
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml'] = [$gwx72_XC_17, './bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml'] = $gwx72_XC_17( './bus-miniprogram/pages/buy/components/confirm-order-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/confirm-order-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/confirm-order-modal/index.js";define("bus-miniprogram/pages/buy/components/confirm-order-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/lx")),i=e(require("../../../../utils/util"));Component({properties:{confirmOrderModalData:{type:Object,value:{leftBtnText:"取消",rightBtnText:"确认提交",modalTitle:"订单信息确认",isShow:!1,showCloseBtn:!0,isTips:!0}},selectedPassengerList:{type:Array,value:[],observer:function(){this.initValidatePassengers()}},currentBus:{type:Object,value:{}},formDateWeek:{type:String,value:""},mobile:{type:String,value:""},submitOrderPassengerAffirmRemind:{type:String,value:"",observer:function(e){e&&this.setData({tipsInfo:{ticketRemindText:e}})}}},data:{validatePassengers:[],tipsInfo:{ticketRemindText:""}},methods:{initValidatePassengers:function(){var e=this.data.selectedPassengerList.filter((function(e){return i.default.validatePassenger(e)||e.isChecked&&e.id}));this.setData({validatePassengers:e})},cancelOrder:function(){t.default.trafficModuleClick("b_traffic_49hjr7r1_mc")},submitValidatedOrder:function(){t.default.trafficModuleClick("b_traffic_knje3vsl_mc"),this.triggerEvent("submitValidatedOrder")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/confirm-order-modal/index.js'});require("bus-miniprogram/pages/buy/components/confirm-order-modal/index.js");$gwx72_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_18 || [];
function gz$gwx72_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'guardian_new-info'])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'guardian']],[3,'guardianName']],[3,'length']],[1,0]],[[6],[[7],[3,'guardian']],[3,'isErrMsg']]],[[6],[[7],[3,'guardian']],[3,'isFocusName']]])
Z([a,[3,'guardian_new-item '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'guardian']],[3,'guardianCardNo']],[3,'length']],[1,0]],[[6],[[7],[3,'guardian']],[3,'isFocusCard']]],[[6],[[7],[3,'guardian']],[3,'isErrMsg']]],[1,'guardian_new-item-active'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'guardian']],[3,'isFocusCard']],[1,'guardian_new-item-focus'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'guardian']],[3,'isErrMsg']],[1,'guardian_new-item-error'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'guardian']],[3,'guardianCardNo']],[3,'length']],[1,0]],[[6],[[7],[3,'guardian']],[3,'isErrMsg']]],[[6],[[7],[3,'guardian']],[3,'isFocusCard']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'guardian']],[3,'guardianCardNo']],[3,'length']],[1,0]])
Z([3,'clearIdNumber'])
Z([3,'guardian-close-image'])
Z([3,'https://p0.meituan.net/travelcube/11832d321e2460b861e4efc374d2c02d1800.png@30w_30h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_18=true;
var x=['./bus-miniprogram/pages/buy/components/guardian-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_18_1()
var xYG=_n('view')
_rz(z,xYG,'class',0,e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,1,e,s,gg)){oZG.wxVkey=1
}
var f1G=_n('view')
_rz(z,f1G,'class',2,e,s,gg)
var c2G=_v()
_(f1G,c2G)
if(_oz(z,3,e,s,gg)){c2G.wxVkey=1
}
var h3G=_v()
_(f1G,h3G)
if(_oz(z,4,e,s,gg)){h3G.wxVkey=1
var o4G=_mz(z,'image',['bindtap',5,'class',1,'src',2],[],e,s,gg)
_(h3G,o4G)
}
c2G.wxXCkey=1
h3G.wxXCkey=1
h3G.wxXCkey=3
_(xYG,f1G)
oZG.wxXCkey=1
_(r,xYG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/guardian-info/index.wxml'] = [$gwx72_XC_18, './bus-miniprogram/pages/buy/components/guardian-info/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/guardian-info/index.wxml'] = $gwx72_XC_18( './bus-miniprogram/pages/buy/components/guardian-info/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/guardian-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/guardian-info/index.js";define("bus-miniprogram/pages/buy/components/guardian-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{guardian:{type:Object,value:{}}},data:{},methods:{inputHandler:function(t){this.triggerEvent("inputHandler",t)},focusHandler:function(t){this.triggerEvent("focusHandler",t)},blurHandler:function(t){this.triggerEvent("blurHandler",t)},clearIdNumber:function(t){this.triggerEvent("clearIdNumber",t.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/guardian-info/index.js'});require("bus-miniprogram/pages/buy/components/guardian-info/index.js");$gwx72_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_19 || [];
function gz$gwx72_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header'])
Z([3,'nav-map-image'])
Z([3,'https://p0.meituan.net/travelcube/b4a4d3c2b59e02b2614eceabc6190ca0149631.png@480w_229h_80q'])
Z([3,'header-bottom'])
Z([3,'header-arrow'])
Z([3,'https://p0.meituan.net/travelcube/c372158a1f396be77a7bbf1e09a3964b277.png'])
Z([[7],[3,'showNavBtn']])
Z([3,'goStationPage'])
Z([3,'nav'])
Z([3,'nav-icon'])
Z([3,'https://p1.meituan.net/travelcube/9a1919b0089e2e773a42f70bd469dee61164.png@32w_32h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_19=true;
var x=['./bus-miniprogram/pages/buy/components/header/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_19_1()
var o6G=_n('view')
_rz(z,o6G,'class',0,e,s,gg)
var l7G=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(o6G,l7G)
var a8G=_n('view')
_rz(z,a8G,'class',3,e,s,gg)
var e0G=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,6,e,s,gg)){t9G.wxVkey=1
var bAH=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var oBH=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(bAH,oBH)
_(t9G,bAH)
}
t9G.wxXCkey=1
t9G.wxXCkey=3
_(o6G,a8G)
_(r,o6G)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/header/index.wxml'] = [$gwx72_XC_19, './bus-miniprogram/pages/buy/components/header/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/header/index.wxml'] = $gwx72_XC_19( './bus-miniprogram/pages/buy/components/header/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/header/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/header/index.js";define("bus-miniprogram/pages/buy/components/header/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{currentBus:{type:Object,value:{}},formDateWeek:{type:String,value:""},showNavBtn:{type:Boolean,value:!1},navBtnText:{type:String,value:""}},data:{},methods:{goStationPage:function(){this.triggerEvent("goStationPage")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/header/index.js'});require("bus-miniprogram/pages/buy/components/header/index.js");$gwx72_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_20 || [];
function gz$gwx72_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'clickConfirmButton'])
Z([[7],[3,'insuranceModalData']])
Z([3,'index'])
Z([3,'insurance'])
Z([[7],[3,'insuranceList']])
Z(z[3])
Z([3,'insurance-li'])
Z([[2,'!=='],[[6],[[7],[3,'insurance']],[3,'ruleId']],[[2,'-'],[1,1]]])
Z([3,'gotoInsuranceDesc'])
Z([3,'insurance-item-wenhao-image'])
Z([[7],[3,'insurance']])
Z([3,'https://p0.meituan.net/travelcube/03f04ef721c2359d61fc4b0ca68750b61113.png'])
Z([3,'selectedInsurance'])
Z([3,'insurance-item insurance-item-right'])
Z([[7],[3,'index']])
Z(z[8])
Z([3,'insurance-check'])
Z([[2,'?:'],[[6],[[7],[3,'insurance']],[3,'checked']],[1,'https://p0.meituan.net/travelcube/60982a40e03bd63392e1600ce0da22fc1465.png'],[1,'https://p0.meituan.net/travelcube/d0e87b46a1e03d13adec376c70b962221349.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_20=true;
var x=['./bus-miniprogram/pages/buy/components/insurance-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_20_1()
var oDH=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'modalData',1],[],e,s,gg)
var fEH=_v()
_(oDH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_n('li')
_rz(z,lKH,'class',7,oHH,hGH,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,8,oHH,hGH,gg)){aLH.wxVkey=1
var tMH=_mz(z,'image',['catchtap',9,'class',1,'data-insurance',2,'src',3],[],oHH,hGH,gg)
_(aLH,tMH)
}
var eNH=_mz(z,'view',['bindtap',13,'class',1,'data-index',2],[],oHH,hGH,gg)
var bOH=_v()
_(eNH,bOH)
if(_oz(z,16,oHH,hGH,gg)){bOH.wxVkey=1
}
var oPH=_mz(z,'image',['class',17,'src',1],[],oHH,hGH,gg)
_(eNH,oPH)
bOH.wxXCkey=1
_(lKH,eNH)
aLH.wxXCkey=1
aLH.wxXCkey=3
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=4
_2z(z,5,cFH,e,s,gg,fEH,'insurance','index','index')
_(r,oDH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/insurance-list/index.wxml'] = [$gwx72_XC_20, './bus-miniprogram/pages/buy/components/insurance-list/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/insurance-list/index.wxml'] = $gwx72_XC_20( './bus-miniprogram/pages/buy/components/insurance-list/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/insurance-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/insurance-list/index.js";define("bus-miniprogram/pages/buy/components/insurance-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/route");Component({properties:{insuranceModalData:{type:Object,value:{}},insuranceList:{type:Array,value:[]}},data:{},observers:{},methods:{selectedInsurance:function(e){this.triggerEvent("selectInsuranceItem",e.currentTarget&&e.currentTarget.dataset)},clickConfirmButton:function(){this.triggerEvent("confirmSelectedInsurance")},closeModal:function(){this.triggerEvent("closeInsuranceModal")},gotoInsuranceDesc:function(r){var t=(r.currentTarget&&r.currentTarget.dataset).insurance;t&&t.insureDescUrl&&(0,e.openPageH5)(t&&t.insureDescUrl)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/insurance-list/index.js'});require("bus-miniprogram/pages/buy/components/insurance-list/index.js");$gwx72_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_21 || [];
function gz$gwx72_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'openModal'])
Z([3,'header-right-container'])
Z([3,'header-right-arrow'])
Z([3,'https://p0.meituan.net/travelcube/91707875fff5f7e9ddc1e6f9586336d1823.png@47w_45h_80q'])
Z([3,'selectedInsurance'])
Z([3,'insurance-price-container'])
Z([3,'insurance-check'])
Z([[2,'?:'],[[6],[[7],[3,'_defaultInsurance']],[3,'checked']],[1,'https://p0.meituan.net/travelcube/3f51db2399dc0bd90c42cf03ef230a441095.png@44w_44h_80q'],[1,'https://p0.meituan.net/travelcube/f34ab083edc2d70489da23314d807869890.png@45w_44h_80q']])
Z([3,'closeInsuranceModal'])
Z([3,'confirmSelectedInsurance'])
Z([3,'selectInsuranceItem'])
Z([[7],[3,'_insuranceList']])
Z([[7],[3,'insuranceModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_21=true;
var x=['./bus-miniprogram/pages/buy/components/insurance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_21_1()
var oRH=_n('view')
_rz(z,oRH,'class',0,e,s,gg)
var fSH=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cTH=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(fSH,cTH)
_(oRH,fSH)
var hUH=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oVH=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(hUH,oVH)
_(oRH,hUH)
_(r,oRH)
var cWH=_mz(z,'insurance-list',['bind:closeInsuranceModal',9,'bind:confirmSelectedInsurance',1,'bind:selectInsuranceItem',2,'insuranceList',3,'insuranceModalData',4],[],e,s,gg)
_(r,cWH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/insurance/index.wxml'] = [$gwx72_XC_21, './bus-miniprogram/pages/buy/components/insurance/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/insurance/index.wxml'] = $gwx72_XC_21( './bus-miniprogram/pages/buy/components/insurance/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/insurance/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/insurance/index.js";define("bus-miniprogram/pages/buy/components/insurance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty");Component({properties:{insuranceList:{type:Array,value:[]},defaultInsurance:{type:Object},mobile:{type:String,value:""}},data:{_insuranceList:[],_defaultInsurance:null,isShowModal:!0,insuranceModalData:{rightBtnText:"确定",modalTitle:"汽车意外险",isShow:!1,showCloseBtn:!0,isCatchClose:!0},saveSelectedInsuranceIndex:null},observers:{insuranceList:function(e){this.setData({_insuranceList:e})},defaultInsurance:function(e){this.setData({_defaultInsurance:e})}},methods:{selectedInsurance:function(){var a=this;this.setData({_defaultInsurance:Object.assign(this.data._defaultInsurance,{checked:!this.data._defaultInsurance.checked})});var t=(this.data._insuranceList||[]).findIndex((function(e){return e&&e.ruleId&&a.data._defaultInsurance&&a.data._defaultInsurance.ruleId&&e.ruleId===a.data._defaultInsurance.ruleId}));t>-1&&this.setData(e({},"_insuranceList["+t+"]",this.data._defaultInsurance)),this.triggerEvent("selectedInsurance",this.data._defaultInsurance)},selectInsuranceItem:function(e){var a=e.detail.index,t=this.data._insuranceList,n=t[a];n&&n.checked||(t=t.map((function(e,t){return t===a?Object.assign(e,{checked:!0}):Object.assign(e,{checked:!1})})),this.setData({_insuranceList:t}),n&&n.ruleId&&-1===n.ruleId||n&&n.ruleId&&this.setData({saveSelectedInsuranceIndex:a}))},confirmSelectedInsurance:function(){if(this.setData({insuranceModalData:Object.assign(this.data.insuranceModalData,{isShow:!1})}),null!==this.data.saveSelectedInsuranceIndex){var e=this.data._insuranceList[this.data.saveSelectedInsuranceIndex];this.triggerEvent("selectedInsurance",e)}},openModal:function(){var e=this.data._insuranceList.map((function(e){return e&&e.ruleId&&-1===e.ruleId&&e.checked?Object.assign(e,{checked:!1}):e}));this.setData({_insuranceList:e,insuranceModalData:Object.assign(this.data.insuranceModalData,{isShow:!0})})},closeInsuranceModal:function(){var e=this,a=this.data._insuranceList.findIndex((function(a){return a.ruleId===e.data._defaultInsurance.ruleId&&a.productId===e.data._defaultInsurance.productId})),t=this.data._insuranceList;t=t.map((function(t,n){return n===a?Object.assign(t,{checked:e.data._defaultInsurance.checked}):Object.assign(t,{checked:!1})})),this.setData({_insuranceList:t,insuranceModalData:Object.assign(this.data.insuranceModalData,{isShow:!1})})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/insurance/index.js'});require("bus-miniprogram/pages/buy/components/insurance/index.js");$gwx72_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_22 || [];
function gz$gwx72_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t'])
Z([[2,'>'],[[6],[[7],[3,'mobile']],[3,'length']],[1,0]])
Z([3,'clearMobile'])
Z([3,'icon-common'])
Z([3,'https://p0.meituan.net/travelcube/11832d321e2460b861e4efc374d2c02d1800.png@30w_30h_80q'])
Z([[7],[3,'isMobileErr']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_22=true;
var x=['./bus-miniprogram/pages/buy/components/mobile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_22_1()
var lYH=_n('view')
_rz(z,lYH,'class',0,e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,1,e,s,gg)){aZH.wxVkey=1
var e2H=_mz(z,'image',['bindtap',2,'class',1,'src',2],[],e,s,gg)
_(aZH,e2H)
}
var t1H=_v()
_(lYH,t1H)
if(_oz(z,5,e,s,gg)){t1H.wxVkey=1
}
aZH.wxXCkey=1
aZH.wxXCkey=3
t1H.wxXCkey=1
_(r,lYH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/mobile/index.wxml'] = [$gwx72_XC_22, './bus-miniprogram/pages/buy/components/mobile/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/mobile/index.wxml'] = $gwx72_XC_22( './bus-miniprogram/pages/buy/components/mobile/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/mobile/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/mobile/index.js";define("bus-miniprogram/pages/buy/components/mobile/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../../../common/lx")),t=e(require("../../../../utils/util")),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{mobile:{type:String,value:"",observer:function(e){this.validateMobile(e)}}},data:{isMobileErr:!1,isMobileFocus:!1},methods:{inputMobile:function(e){this.triggerEvent("inputMobile",e.detail.value),this.setData({isMobileFocus:!0})},validateMobile:function(e){var i=!t.default.validatePhone(e);!i&&this.data.isMobileFocus&&r.hideKeyboard(),this.setData({isMobileErr:i}),this.triggerEvent("blurMobile",i)},clearMobile:function(){i.default.trafficModuleClick("b_traffic_ccp41fbb_mc"),this.triggerEvent("clearMobile")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/mobile/index.js'});require("bus-miniprogram/pages/buy/components/mobile/index.js");$gwx72_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_23 || [];
function gz$gwx72_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t'])
Z([a,[3,'padding-right: 0;padding-bottom: '],[[2,'?:'],[[2,'!=='],[[7],[3,'addPassengerBtnStatus']],[1,'hidden']],[1,'0'],[1,'30rpx']],[3,';overflow: hidden;']])
Z([3,'passenger'])
Z([[7],[3,'selectedPassengerList']])
Z([3,'index'])
Z([[9],[[9],[[8],'passenger',[[7],[3,'passenger']]],[[8],'index',[[7],[3,'index']]]],[[8],'isDeletePassengerIndex',[[7],[3,'isDeletePassengerIndex']]]])
Z([3,'passenger-item-new'])
Z([[2,'!=='],[[7],[3,'addPassengerBtnStatus']],[1,'hidden']])
Z([3,'addNewPassenger'])
Z([a,[3,'passenger_new-add '],[[2,'?:'],[[2,'==='],[[7],[3,'addPassengerBtnStatus']],[1,'disable']],[1,'passenger_new-add-disabled'],[1,'']]])
Z([3,'passenger_new-add-image'])
Z([3,'https://p0.meituan.net/travelcube/95c29b0c97b7b618d1c919ac02100ad11645.png@30w_30h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_23=true;
var x=['./bus-miniprogram/pages/buy/components/passenger-new/index.wxml','./item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_23_1()
var o4H=e_[x[0]].i
_ai(o4H,x[1],e_,x[0],1,1)
var x5H=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var f7H=_v()
_(x5H,f7H)
var c8H=function(o0H,h9H,cAI,gg){
var lCI=_v()
_(cAI,lCI)
var aDI=_oz(z,6,o0H,h9H,gg)
var tEI=_gd(x[0],aDI,e_,d_)
if(tEI){
var eFI=_1z(z,5,o0H,h9H,gg) || {}
var cur_globalf=gg.f
lCI.wxXCkey=3
tEI(eFI,eFI,lCI,gg)
gg.f=cur_globalf
}
else _w(aDI,x[0],1,463)
return cAI
}
f7H.wxXCkey=2
_2z(z,3,c8H,e,s,gg,f7H,'passenger','index','index')
var o6H=_v()
_(x5H,o6H)
if(_oz(z,7,e,s,gg)){o6H.wxVkey=1
var bGI=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var oHI=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(bGI,oHI)
_(o6H,bGI)
}
o6H.wxXCkey=1
o6H.wxXCkey=3
_(r,x5H)
o4H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/index.wxml'] = [$gwx72_XC_23, './bus-miniprogram/pages/buy/components/passenger-new/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-new/index.wxml'] = $gwx72_XC_23( './bus-miniprogram/pages/buy/components/passenger-new/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/passenger-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/passenger-new/index.js";define("bus-miniprogram/pages/buy/components/passenger-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/lx")),a=e(require("../../../../utils/util"));Component({properties:{AllPassengerList:{type:Array,value:[]},selectedPassengerList:{type:Array,value:[],observer:function(){this.updateAddPassengerBtnStatus()}},maxBuyLimit:{type:Number,value:5}},data:{addPassengerBtnStatus:"disable",isDeletePassengerIndex:-1},methods:{deleteBeforePassenger:function(e){var t=e.currentTarget.dataset.index,a=void 0===t?-1:t;this.data.isDeletePassengerIndex>-1?this.setData({isDeletePassengerIndex:-1}):this.setData({isDeletePassengerIndex:a})},clickPassengerInfoArea:function(e){this.data.isDeletePassengerIndex>-1?this.setData({isDeletePassengerIndex:-1}):this.unfoldPassengerInfoForm(e)},unfoldPassengerInfoForm:function(e){t.default.trafficModuleClick("b_traffic_1s3lt4ko_mc"),this.triggerEvent("unfoldPassengerInfoForm",e.currentTarget.dataset)},updateAddPassengerBtnStatus:function(){var e=this.data.selectedPassengerList;if(e&&e.length){var t=e.every((function(e){return a.default.validatePassenger(e)}));if(e.length>=this.data.maxBuyLimit)return void this.setData({addPassengerBtnStatus:"hidden"});if(!t)return void this.setData({addPassengerBtnStatus:"disable"});this.setData({addPassengerBtnStatus:"enable"})}},addNewPassenger:function(){"enable"===this.data.addPassengerBtnStatus&&t.default.trafficModuleClick("b_traffic_rqxcwp57_mc"),this.triggerEvent("addNewPassenger")},deleteNewPassenger:function(){this.closeDeleteModal(),this.triggerEvent("deleteNewPassenger")},showDeleteModal:function(e){this.deleteBeforePassenger(e),this.triggerEvent("showDeleteModal",e.currentTarget.dataset)},inputHandler:function(e){this.triggerEvent("inputHandler",e)},focusHandler:function(e){this.triggerEvent("focusHandler",e)},blurHandler:function(e){this.triggerEvent("blurHandler",e)},takePhoto:function(e){this.triggerEvent("takePhoto",e.currentTarget.dataset)},clearIdNumber:function(e){this.triggerEvent("clearIdNumber",e.currentTarget.dataset)},clearPassengerName:function(e){this.triggerEvent("clearPassengerName",e.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/passenger-new/index.js'});require("bus-miniprogram/pages/buy/components/passenger-new/index.js");$gwx72_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_24 || [];
function gz$gwx72_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'m-t'])
Z([3,'padding-right: 0;padding-bottom: 0;overflow: hidden;flex: 1;'])
Z([3,'showPassengerList'])
Z([3,'passenger_old-add'])
Z([3,'passenger_old-add-image'])
Z([3,'https://p0.meituan.net/travelcube/7390c29068d22fa9d2af452c4fa11cee1423.png'])
Z([3,'scroll-x'])
Z([3,'true'])
Z([3,'passenger'])
Z([[7],[3,'optionPassengerList']])
Z([3,'index'])
Z([3,'selectNamePassenger'])
Z([a,[3,'passenger_old-name-li '],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isChecked']],[1,'passenger_old-name-li-checked'],[1,'']]])
Z([[7],[3,'passenger']])
Z([[6],[[7],[3,'passenger']],[3,'isChecked']])
Z([3,'passenger_old-checked-i'])
Z([3,'https://p1.meituan.net/travelcube/e190e46e383eff6fa76d8c5d74e6b1671067.png'])
Z([[2,'>'],[[6],[[7],[3,'selectedPassengerList']],[3,'length']],[1,0]])
Z(z[8])
Z([[7],[3,'selectedPassengerList']])
Z(z[10])
Z([a,[3,'passenger_old-list-view '],[[2,'?:'],[[2,'==='],[[7],[3,'isDeletePassengerIndex']],[[7],[3,'index']]],[1,'passenger_old-list-view-trans'],[1,'']]])
Z([3,'deleteBeforePassenger'])
Z([3,'passenger_old-delete-before'])
Z([[7],[3,'index']])
Z([3,'passenger_old-delete-before-image'])
Z([3,'https://p0.meituan.net/travelcube/1d95727b2b4ed3de79b5a69ddf8d4026594.png'])
Z([3,'clickPassengerInfoArea'])
Z(z[24])
Z(z[13])
Z([3,'EDIT'])
Z([3,'display: inline-block; flex: 1;'])
Z([[9],[[8],'passenger',[[7],[3,'passenger']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'passenger-item-old'])
Z([3,'goPassengerPage'])
Z([3,'passenger_old-edit'])
Z(z[13])
Z(z[30])
Z([3,'passenger_old-edit-image'])
Z([3,'https://p1.meituan.net/travelcube/ee1ce54c54c6b536654c87a9251a18491138.png@24w_24h_80q'])
Z([3,'deletePassenger'])
Z([3,'passenger_old-delete'])
Z(z[13])
Z([3,'passenger_old-delete-image'])
Z([3,'https://p0.meituan.net/travelcube/83f19a684c760b44c5576ca25f33aaa2966.png@30w_30h_80q'])
Z([3,'addPassenger'])
Z([[7],[3,'passengerListModalData']])
Z([3,'passenger-all-list-btn'])
Z(z[34])
Z([3,'passenger-all-list-button'])
Z([3,'UPLOAD'])
Z([3,'passenger_new-add-image'])
Z([3,'https://p0.meituan.net/travelcube/6e6ed5866aea79f354167a1503db7d6c1370.png'])
Z(z[34])
Z([3,'passenger-all-list-button add'])
Z([3,'ADD'])
Z(z[51])
Z([3,'https://p0.meituan.net/travelcube/95c29b0c97b7b618d1c919ac02100ad11645.png'])
Z([1,true])
Z([3,'max-height: calc(70vh - 162rpx);'])
Z([1,false])
Z(z[8])
Z([[7],[3,'localAllPassenger']])
Z(z[10])
Z([3,'selectListPassenger'])
Z([3,'passenger-all-list'])
Z(z[13])
Z([3,'passenger-all-list-view'])
Z(z[34])
Z([3,'passenger-all-list-edit'])
Z(z[13])
Z(z[30])
Z([3,'passenger-all-list-edit-image'])
Z([3,'https://p0.meituan.net/travelcube/a84b19cf1a282049d01c6bf442b6805e979.png@30w_30h_80q'])
Z(z[32])
Z(z[33])
Z([3,'passenger-all-list-checked-image'])
Z([[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isChecked']],[1,'https://p0.meituan.net/travelcube/3f51db2399dc0bd90c42cf03ef230a441095.png@44w_44h_80q'],[1,'https://p0.meituan.net/travelcube/f34ab083edc2d70489da23314d807869890.png@45w_44h_80q']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_24=true;
var x=['./bus-miniprogram/pages/buy/components/passenger-old/index.wxml','./item.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_24_1()
var oJI=e_[x[0]].i
_ai(oJI,x[1],e_,x[0],1,2)
var fKI=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hMI=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var oNI=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(hMI,oNI)
_(fKI,hMI)
var cOI=_mz(z,'scroll-view',['class',6,'scrollX',1],[],e,s,gg)
var oPI=_v()
_(cOI,oPI)
var lQI=function(tSI,aRI,eTI,gg){
var oVI=_mz(z,'view',['catchtap',11,'class',1,'data-passenger',2],[],tSI,aRI,gg)
var xWI=_v()
_(oVI,xWI)
if(_oz(z,14,tSI,aRI,gg)){xWI.wxVkey=1
var oXI=_mz(z,'image',['class',15,'src',1],[],tSI,aRI,gg)
_(xWI,oXI)
}
xWI.wxXCkey=1
xWI.wxXCkey=3
_(eTI,oVI)
return eTI
}
oPI.wxXCkey=4
_2z(z,9,lQI,e,s,gg,oPI,'passenger','index','index')
_(fKI,cOI)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,17,e,s,gg)){cLI.wxVkey=1
var fYI=_v()
_(cLI,fYI)
var cZI=function(o2I,h1I,c3I,gg){
var l5I=_n('view')
_rz(z,l5I,'class',21,o2I,h1I,gg)
var a6I=_mz(z,'view',['catchtap',22,'class',1,'data-index',2],[],o2I,h1I,gg)
var t7I=_mz(z,'image',['class',25,'src',1],[],o2I,h1I,gg)
_(a6I,t7I)
_(l5I,a6I)
var e8I=_mz(z,'view',['catchtap',27,'data-index',1,'data-passenger',2,'data-type',3,'style',4],[],o2I,h1I,gg)
var b9I=_v()
_(e8I,b9I)
var o0I=_oz(z,33,o2I,h1I,gg)
var xAJ=_gd(x[0],o0I,e_,d_)
if(xAJ){
var oBJ=_1z(z,32,o2I,h1I,gg) || {}
var cur_globalf=gg.f
b9I.wxXCkey=3
xAJ(oBJ,oBJ,b9I,gg)
gg.f=cur_globalf
}
else _w(o0I,x[0],1,1883)
_(l5I,e8I)
var fCJ=_mz(z,'view',['catchtap',34,'class',1,'data-passenger',2,'data-type',3],[],o2I,h1I,gg)
var cDJ=_mz(z,'image',['class',38,'src',1],[],o2I,h1I,gg)
_(fCJ,cDJ)
_(l5I,fCJ)
var hEJ=_mz(z,'view',['catchtap',40,'class',1,'data-passenger',2],[],o2I,h1I,gg)
var oFJ=_mz(z,'image',['class',43,'src',1],[],o2I,h1I,gg)
_(hEJ,oFJ)
_(l5I,hEJ)
_(c3I,l5I)
return c3I
}
fYI.wxXCkey=4
_2z(z,19,cZI,e,s,gg,fYI,'passenger','index','index')
}
else{cLI.wxVkey=2
}
cLI.wxXCkey=1
cLI.wxXCkey=3
_(r,fKI)
var cGJ=_mz(z,'half-modal',['bind:rightbtnhandler',45,'modalData',1],[],e,s,gg)
var oHJ=_n('view')
_rz(z,oHJ,'class',47,e,s,gg)
var lIJ=_mz(z,'view',['catchtap',48,'class',1,'data-type',2],[],e,s,gg)
var aJJ=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
var tKJ=_mz(z,'view',['catchtap',53,'class',1,'data-type',2],[],e,s,gg)
var eLJ=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
_(tKJ,eLJ)
_(oHJ,tKJ)
_(cGJ,oHJ)
var bMJ=_mz(z,'scroll-view',['scrollY',58,'style',1,'throttle',2],[],e,s,gg)
var oNJ=_v()
_(bMJ,oNJ)
var xOJ=function(fQJ,oPJ,cRJ,gg){
var oTJ=_mz(z,'view',['catchtap',64,'class',1,'data-passenger',2],[],fQJ,oPJ,gg)
var cUJ=_n('view')
_rz(z,cUJ,'class',67,fQJ,oPJ,gg)
var oVJ=_mz(z,'view',['catchtap',68,'class',1,'data-passenger',2,'data-type',3],[],fQJ,oPJ,gg)
var lWJ=_mz(z,'image',['class',72,'src',1],[],fQJ,oPJ,gg)
_(oVJ,lWJ)
_(cUJ,oVJ)
var aXJ=_v()
_(cUJ,aXJ)
var tYJ=_oz(z,75,fQJ,oPJ,gg)
var eZJ=_gd(x[0],tYJ,e_,d_)
if(eZJ){
var b1J=_1z(z,74,fQJ,oPJ,gg) || {}
var cur_globalf=gg.f
aXJ.wxXCkey=3
eZJ(b1J,b1J,aXJ,gg)
gg.f=cur_globalf
}
else _w(tYJ,x[0],1,3908)
var o2J=_mz(z,'image',['class',76,'src',1],[],fQJ,oPJ,gg)
_(cUJ,o2J)
_(oTJ,cUJ)
_(cRJ,oTJ)
return cRJ
}
oNJ.wxXCkey=4
_2z(z,62,xOJ,e,s,gg,oNJ,'passenger','index','index')
_(cGJ,bMJ)
_(r,cGJ)
oJI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-old/index.wxml'] = [$gwx72_XC_24, './bus-miniprogram/pages/buy/components/passenger-old/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/passenger-old/index.wxml'] = $gwx72_XC_24( './bus-miniprogram/pages/buy/components/passenger-old/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/passenger-old/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/passenger-old/index.js";define("bus-miniprogram/pages/buy/components/passenger-old/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{localAllPassenger:{type:Array,value:[]},optionPassengerList:{type:Array,value:[]},selectedPassengerList:{type:Array,value:[]},maxBuyLimit:{type:Number,value:5},isDeletePassengerIndex:{type:Number,value:-1},passengerListModalData:{type:Object,value:{rightBtnText:"确认",modalTitle:"选择乘客",isShow:!1}}},data:{selectedPassengerText:"请选择乘客"},observers:{selectedPassengerList:function(){this.getSelectedPassengerText()}},methods:{getSelectedPassengerText:function(){var e=this.data.selectedPassengerList.length,t="";t=e>0&&e<=this.data.maxBuyLimit?"已选乘客 ".concat(e,"人"):"请选择乘客",this.setData({selectedPassengerText:t})},selectNamePassenger:function(e){var t=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){t.triggerEvent("selectNamePassenger",e.currentTarget.dataset)}),300)},showPassengerList:function(t){e.default.trafficModuleView("b_traffic_nkq06i48_mv"),e.default.trafficModuleClick("b_traffic_lfh0q89g_mc");var s=this.data.passengerListModalData;this.setData({passengerListModalData:Object.assign(s,{isShow:!0})}),this.triggerEvent("showPassengerList",t.currentTarget.dataset)},clickPassengerInfoArea:function(e){this.triggerEvent("clickPassengerInfoArea",e.currentTarget.dataset)},deleteBeforePassenger:function(e){this.triggerEvent("deleteBeforePassenger",e.currentTarget.dataset)},deletePassenger:function(e){this.triggerEvent("deletePassenger",e.currentTarget.dataset)},goPassengerPage:function(e){this.triggerEvent("goPassengerPage",e.currentTarget.dataset)},addPassenger:function(){var e=this.data.passengerListModalData;this.setData({passengerListModalData:Object.assign(e,{isShow:!1})}),this.triggerEvent("addPassenger")},selectListPassenger:function(e){this.triggerEvent("selectListPassenger",e.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/passenger-old/index.js'});require("bus-miniprogram/pages/buy/components/passenger-old/index.js");$gwx72_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_25 || [];
function gz$gwx72_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'terms'])
Z([[7],[3,'currentReturnChargeFee']])
Z([3,'showTipHandler'])
Z([3,'reserve-tip-enter vertical-middle'])
Z([3,'5'])
Z([3,'terms-arrow'])
Z([3,'https://p0.meituan.net/travelcube/5a02f68b073451d710b75b90de162017878.png'])
Z([3,'goStationPage'])
Z([[7],[3,'canChangeTicket']])
Z([[7],[3,'canReturnTicket']])
Z([[7],[3,'changeTicketTip']])
Z([[7],[3,'departureStationInfo']])
Z([[7],[3,'maxBuyLimit']])
Z([[7],[3,'noticeModalData']])
Z([[7],[3,'refundInformation']])
Z([[7],[3,'returnTicketTip']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'tabIndex']]])
Z([[7],[3,'tabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_25=true;
var x=['./bus-miniprogram/pages/buy/components/terms/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_25_1()
var o4J=_n('view')
_rz(z,o4J,'class',0,e,s,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,1,e,s,gg)){f5J.wxVkey=1
}
var c6J=_mz(z,'view',['catchtap',2,'class',1,'data-index',2],[],e,s,gg)
var h7J=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(c6J,h7J)
_(o4J,c6J)
f5J.wxXCkey=1
_(r,o4J)
var o8J=_mz(z,'notice-modal',['bind:goStationPage',7,'canChangeTicket',1,'canReturnTicket',2,'changeTicketTimeLimitTip',3,'departureStationInfo',4,'maxLimit',5,'noticeModalData',6,'refundInformation',7,'returnTicketTimeLimitTip',8,'scrollView',9,'tabIndex',10],[],e,s,gg)
_(r,o8J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/terms/index.wxml'] = [$gwx72_XC_25, './bus-miniprogram/pages/buy/components/terms/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/terms/index.wxml'] = $gwx72_XC_25( './bus-miniprogram/pages/buy/components/terms/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/terms/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/terms/index.js";define("bus-miniprogram/pages/buy/components/terms/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{canReturnTicket:{type:Boolean,value:!1},returnTicketTip:{type:String,value:""},canChangeTicket:{type:Boolean,value:!1},changeTicketTip:{type:String,value:""},noticeModalData:{type:Object,value:{rightBtnText:"知道了",modalTitle:"预订须知",isShow:!1,isTips:!0}},tabIndex:{type:Number,value:0},maxBuyLimit:{type:Number,value:5},refundInformation:{type:Array,value:[]},departureStationInfo:{type:Object,value:{}},isThenStartWarningLine:{type:Number,value:0},currentReturnChargeFee:{type:String,value:""}},data:{},methods:{showTipHandler:function(t){var a=this.data.noticeModalData,i=t.currentTarget.dataset.index;e.default.trafficModuleClick("b_traffic_c1h0dozb_mc",{message:i.toString()}),this.setData({noticeModalData:Object.assign(a,{isShow:!0}),tabIndex:i}),e.default.trafficModuleView("b_traffic_342e5w2i_mv")},goStationPage:function(){this.triggerEvent("goStationPage")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/terms/index.js'});require("bus-miniprogram/pages/buy/components/terms/index.js");$gwx72_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_26 || [];
function gz$gwx72_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'voucherList']],[3,'length']],[1,0]])
Z([3,'goVoucherList'])
Z([3,'voucher-text'])
Z([3,'voucher-image'])
Z([3,'https://p0.meituan.net/travelcube/cedd8fdaeeedfb5dc6a400d477ef1d104372.png'])
Z([[6],[[7],[3,'activeInfo']],[3,'selected']])
Z([3,'voucher-icon'])
Z([3,'https://p1.meituan.net/travelcube/9373735c7937c7ec5a4359dc651cea88778.png@24w_24h_80q'])
Z([3,'position: relative; top: -4rpx; margin-left: 6rpx; margin-right: 36rpx'])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'hideModalHandler'])
Z([3,'successVoucher'])
Z([[7],[3,'voucherModalData']])
Z([3,'true'])
Z([3,'max-height: 66vh;'])
Z([1,false])
Z([3,'index'])
Z([3,'voucher'])
Z([[7],[3,'voucherList']])
Z([3,'activeId'])
Z([3,'selectedVoucher'])
Z([a,[[2,'?:'],[[6],[[7],[3,'voucher']],[3,'available']],[1,'voucher-item'],[1,'voucher-item-unavailable']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'voucherList']],[3,'length']],[1,1]],[1,'voucher-item-only'],[1,'']],[3,' ']])
Z([[7],[3,'voucher']])
Z([[6],[[7],[3,'voucher']],[3,'activeRuleDesc']])
Z([[2,'!'],[[6],[[7],[3,'voucher']],[3,'available']]])
Z([3,'voucher-item-checked'])
Z([3,'https://p0.meituan.net/travelcube/8b8e973c16c9f5f6553a476774c6ee1f1670.png@66w_66h_80q'])
Z([[6],[[7],[3,'voucher']],[3,'selected']])
Z(z[27])
Z([3,'https://p1.meituan.net/travelcube/dff9ef3741e2203cd5d11c32c2fc1ef71981.png@66w_66h_80q'])
Z(z[27])
Z([3,'https://p0.meituan.net/travelcube/e3f16578b6f5dd7b46cd9a164c4bda1f1915.png@66w_66h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_26=true;
var x=['./bus-miniprogram/pages/buy/components/voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_26_1()
var o0J=_v()
_(r,o0J)
if(_oz(z,0,e,s,gg)){o0J.wxVkey=1
var lAK=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var tCK=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(lAK,tCK)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,5,e,s,gg)){aBK.wxVkey=1
var eDK=_mz(z,'image',['class',6,'src',1,'style',2],[],e,s,gg)
_(aBK,eDK)
}
else{aBK.wxVkey=2
var bEK=_mz(z,'image',['class',9,'src',1,'style',2],[],e,s,gg)
_(aBK,bEK)
}
aBK.wxXCkey=1
aBK.wxXCkey=3
aBK.wxXCkey=3
_(o0J,lAK)
}
var oFK=_mz(z,'half-modal',['bind:hideModalHandler',12,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var xGK=_mz(z,'scroll-view',['scrollY',15,'style',1,'throttle',2],[],e,s,gg)
var oHK=_v()
_(xGK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_mz(z,'view',['bindtap',22,'class',1,'data-value',2],[],hKK,cJK,gg)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,25,hKK,cJK,gg)){lOK.wxVkey=1
}
var aPK=_n('view')
var tQK=_v()
_(aPK,tQK)
if(_oz(z,26,hKK,cJK,gg)){tQK.wxVkey=1
var eRK=_mz(z,'image',['class',27,'src',1],[],hKK,cJK,gg)
_(tQK,eRK)
}
else if(_oz(z,29,hKK,cJK,gg)){tQK.wxVkey=2
var bSK=_mz(z,'image',['class',30,'src',1],[],hKK,cJK,gg)
_(tQK,bSK)
}
else{tQK.wxVkey=3
var oTK=_mz(z,'image',['class',32,'src',1],[],hKK,cJK,gg)
_(tQK,oTK)
}
tQK.wxXCkey=1
tQK.wxXCkey=3
tQK.wxXCkey=3
tQK.wxXCkey=3
_(oNK,aPK)
lOK.wxXCkey=1
_(oLK,oNK)
return oLK
}
oHK.wxXCkey=4
_2z(z,20,fIK,e,s,gg,oHK,'voucher','index','activeId')
_(oFK,xGK)
_(r,oFK)
o0J.wxXCkey=1
o0J.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/components/voucher/index.wxml'] = [$gwx72_XC_26, './bus-miniprogram/pages/buy/components/voucher/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/components/voucher/index.wxml'] = $gwx72_XC_26( './bus-miniprogram/pages/buy/components/voucher/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/components/voucher/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/components/voucher/index.js";define("bus-miniprogram/pages/buy/components/voucher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/lx")),a=e(require("../../../../utils/util"));Component({properties:{voucherList:{type:Array,value:[]},activeInfo:{type:Object,value:{}},voucherModalData:{type:Object,value:{rightBtnText:"确定",modalTitle:"选择抵用券",isShow:!1,isCatchClose:!0}},voucherCurrent:{type:Object,value:{}},validatePassengerNum:{type:Number,value:0}},data:{isIPX:a.default.isIphoneX()},observers:{},methods:{goVoucherList:function(){t.default.trafficModuleClick("b_traffic_ov9y0c3u_mc");var e=this.data.voucherModalData;this.setData({voucherModalData:Object.assign(e,{isShow:!0})})},selectedVoucher:function(e){this.triggerEvent("selectedVoucher",e.currentTarget&&e.currentTarget.dataset)},successVoucher:function(){var e=this.data.voucherModalData;this.setData({voucherModalData:Object.assign(e,{isShow:!1})}),this.triggerEvent("successVoucher")},hideModalHandler:function(){var e=this.data.voucherModalData;this.setData({voucherModalData:Object.assign(e,{isShow:!1})}),this.triggerEvent("closeVoucher")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/buy/components/voucher/index.js'});require("bus-miniprogram/pages/buy/components/voucher/index.js");$gwx72_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_27 || [];
function gz$gwx72_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'buy-container fst-root'])
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([[7],[3,'canScroll']])
Z([a,[3,'height: 100%; overflow: hidden; overflow-y: scroll; position: relative;margin-top:'],[[7],[3,'navigationHeight']],[3,'px']])
Z(z[5])
Z([[7],[3,'nichePlaceholder']])
Z([3,'setCurrentTip'])
Z([3,'setTipsModalData'])
Z([3,'setTipsData'])
Z([3,'showEdidemicPolicyModal'])
Z([3,'margin: 0 18rpx 18rpx'])
Z([[7],[3,'tipsInfo']])
Z([3,'schedule-info-box'])
Z([3,'goStationPage'])
Z([[7],[3,'currentBus']])
Z([[7],[3,'formDateWeek']])
Z([[7],[3,'navBtnText']])
Z([[7],[3,'showNavBtn']])
Z(z[17])
Z([[6],[[7],[3,'currentBus']],[3,'canChangeTicket']])
Z([[6],[[7],[3,'currentBus']],[3,'canReturnTicket']])
Z([[6],[[7],[3,'currentBus']],[3,'changeTicketTimeLimitTip']])
Z([[7],[3,'currentReturnChargeFee']])
Z([[7],[3,'departureStationInfo']])
Z([[7],[3,'isThenStartWarningLine']])
Z([[7],[3,'maxBuyLimit']])
Z([[7],[3,'noticeModalData']])
Z([[7],[3,'refundInformation']])
Z([[6],[[7],[3,'currentBus']],[3,'returnTicketTimeLimitTip']])
Z([[7],[3,'passengersReady']])
Z([[2,'<'],[[6],[[7],[3,'AllPassengerList']],[3,'length']],[1,1]])
Z([[7],[3,'AllPassengerList']])
Z([3,'addNewPassenger'])
Z([3,'blurHandler'])
Z([3,'clearIdNumber'])
Z([3,'clearPassengerName'])
Z([3,'deleteNewPassenger'])
Z([3,'focusHandler'])
Z([3,'inputHandler'])
Z([3,'showDeleteModal'])
Z([3,'takePhoto'])
Z([3,'unfoldPassengerInfoForm'])
Z(z[29])
Z([[7],[3,'selectedPassengerList']])
Z([3,'addPassenger'])
Z([3,'clickPassengerInfoArea'])
Z([3,'deleteBeforePassenger'])
Z([3,'deletePassenger'])
Z([3,'goPassengerPage'])
Z([3,'selectListPassenger'])
Z([3,'selectNamePassenger'])
Z([3,'showPassengerList'])
Z([[7],[3,'isDeletePassengerIndex']])
Z([[7],[3,'localAllPassenger']])
Z(z[29])
Z([[7],[3,'optionPassengerList']])
Z([[7],[3,'passengerListModalData']])
Z(z[47])
Z([3,'blurMobile'])
Z([3,'clearMobile'])
Z([3,'inputMobile'])
Z([[7],[3,'mobile']])
Z([[2,'||'],[[2,'<'],[[7],[3,'validatePassengerNum']],[1,1]],[[7],[3,'isMobileErr']]])
Z([[2,'==='],[[6],[[7],[3,'alternativeSchedule']],[3,'isShow']],[1,1]])
Z([[7],[3,'alternativeSchedule']])
Z([3,'selectedAlternativeCoach'])
Z([[2,'>'],[[6],[[7],[3,'insuranceList']],[3,'length']],[1,0]])
Z([3,'selectedInsurance'])
Z([[7],[3,'defaultInsurance']])
Z([[7],[3,'insuranceList']])
Z([3,'chooseXproduct'])
Z([[7],[3,'buyProportion']])
Z(z[5])
Z([[7],[3,'xproductList']])
Z(z[34])
Z([3,'meituan-logo-class'])
Z([[7],[3,'activeInfo']])
Z([3,'closeVoucher'])
Z([3,'selectedVoucher'])
Z([3,'submitOrderDebounce'])
Z([3,'submitValidatedOrder'])
Z([3,'successVoucher'])
Z([[2,'?:'],[[7],[3,'isIPX']],[1,'feed-bottom-view-IPX'],[1,'']])
Z(z[18])
Z([[7],[3,'currentXproduct']])
Z(z[72])
Z(z[19])
Z([[7],[3,'isMobileErr']])
Z([[7],[3,'isOpenSubmitOrderPassengerAffirm']])
Z([[7],[3,'isThenLatestReturnTime']])
Z(z[65])
Z([[7],[3,'orderdetailModalData']])
Z([[7],[3,'preferentialPrice']])
Z([[7],[3,'selectedPassengerLength']])
Z(z[47])
Z([[7],[3,'singlePrice']])
Z([3,'width: 100%;position: fixed; bottom: 0;z-index: 2; background: #fff;'])
Z([[7],[3,'submitOrderPassengerAffirmRemind']])
Z([[7],[3,'totalPrice']])
Z([[7],[3,'validatePassengerNum']])
Z([[7],[3,'voucherList']])
Z([[7],[3,'voucherModalData']])
Z([3,'personalInfoProtectAlarmBtnHandler'])
Z([[7],[3,'personalInfoProtectAlarmModal']])
Z([3,'personalInfoProtectConfirmLeftBtnHandler'])
Z([3,'personalInfoProtectConfirmRightBtnHandler'])
Z([[7],[3,'personalInfoProtectConfirmModal']])
Z([3,'guardianInfosubmitLeftBtnHandler'])
Z([3,'guardianInfosubmitRightBtnHandler'])
Z([[7],[3,'guardianInfoModal']])
Z([3,'guardianBlurHandler'])
Z([3,'guardianClearIdNumber'])
Z([3,'guardianFocusHandler'])
Z([3,'guardianInputHandler'])
Z([[7],[3,'guardian']])
Z([[7],[3,'passengerIncompleteModal']])
Z([3,'submitOrderModalLeftBtnHandler'])
Z([3,'submitOrderModalRightBtnHandler'])
Z([[7],[3,'submitOrderModalData']])
Z([3,'onRequestLx'])
Z([[7],[3,'tipsModalData']])
Z([[7],[3,'showNoticeTips']])
Z([[7],[3,'showVoucherTips']])
Z([[2,'&&'],[[7],[3,'epidemicPolicyModalData']],[[6],[[7],[3,'epidemicPolicyModalData']],[3,'isShow']]])
Z([3,'closePolicyModal'])
Z([[7],[3,'epidemicPolicyInfo']])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'epidemicPolicyTabIndex']]])
Z([[7],[3,'epidemicPolicyTabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_27=true;
var x=['./bus-miniprogram/pages/buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_27_1()
var oVK=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var cXK=_mz(z,'custom-navigation',['bind:navigateBack',2,'headerData',1],[],e,s,gg)
_(oVK,cXK)
var hYK=_mz(z,'scroll-view',['scrollTop',4,'scrollX',1,'scrollY',2,'style',3,'throttle',4],[],e,s,gg)
var oZK=_v()
_(hYK,oZK)
if(_oz(z,9,e,s,gg)){oZK.wxVkey=1
var l3K=_mz(z,'niche',['bind:setCurrentTip',10,'bind:setModalData',1,'bind:setTipsData',2,'bind:showEdidemicPolicyModal',3,'noticeTipStyle',4,'tipsInfo',5],[],e,s,gg)
_(oZK,l3K)
}
var a4K=_n('view')
_rz(z,a4K,'class',16,e,s,gg)
var t5K=_mz(z,'header',['bind:goStationPage',17,'currentBus',1,'formDateWeek',2,'navBtnText',3,'showNavBtn',4],[],e,s,gg)
_(a4K,t5K)
var e6K=_mz(z,'terms',['bind:goStationPage',22,'canChangeTicket',1,'canReturnTicket',2,'changeTicketTip',3,'currentReturnChargeFee',4,'departureStationInfo',5,'isThenStartWarningLine',6,'maxBuyLimit',7,'noticeModalData',8,'refundInformation',9,'returnTicketTip',10],[],e,s,gg)
_(a4K,e6K)
_(hYK,a4K)
var c1K=_v()
_(hYK,c1K)
if(_oz(z,33,e,s,gg)){c1K.wxVkey=1
var b7K=_v()
_(c1K,b7K)
if(_oz(z,34,e,s,gg)){b7K.wxVkey=1
var o8K=_mz(z,'passenger-new',['allPassengerList',35,'bind:addNewPassenger',1,'bind:blurHandler',2,'bind:clearIdNumber',3,'bind:clearPassengerName',4,'bind:deleteNewPassenger',5,'bind:focusHandler',6,'bind:inputHandler',7,'bind:showDeleteModal',8,'bind:takePhoto',9,'bind:unfoldPassengerInfoForm',10,'maxBuyLimit',11,'selectedPassengerList',12],[],e,s,gg)
_(b7K,o8K)
}
else{b7K.wxVkey=2
var x9K=_mz(z,'passenger-old',['bind:addPassenger',48,'bind:clickPassengerInfoArea',1,'bind:deleteBeforePassenger',2,'bind:deletePassenger',3,'bind:goPassengerPage',4,'bind:selectListPassenger',5,'bind:selectNamePassenger',6,'bind:showPassengerList',7,'isDeletePassengerIndex',8,'localAllPassenger',9,'maxBuyLimit',10,'optionPassengerList',11,'passengerListModalData',12,'selectedPassengerList',13],[],e,s,gg)
_(b7K,x9K)
}
b7K.wxXCkey=1
b7K.wxXCkey=3
b7K.wxXCkey=3
}
var o0K=_mz(z,'mobile',['bind:blurMobile',62,'bind:clearMobile',1,'bind:inputMobile',2,'mobile',3],[],e,s,gg)
_(hYK,o0K)
var fAL=_n('view')
_rz(z,fAL,'hidden',66,e,s,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,67,e,s,gg)){cBL.wxVkey=1
var oDL=_mz(z,'alternative-coach',['alternativeSchedule',68,'bind:selectedAlternativeCoach',1],[],e,s,gg)
_(cBL,oDL)
}
var hCL=_v()
_(fAL,hCL)
if(_oz(z,70,e,s,gg)){hCL.wxVkey=1
var cEL=_mz(z,'insurance',['bind:selectedInsurance',71,'defaultInsurance',1,'insuranceList',2],[],e,s,gg)
_(hCL,cEL)
}
var oFL=_mz(z,'xproduct',['bind:chooseXproduct',74,'buyProportion',1,'isAutomaticEject',2,'xproductList',3],[],e,s,gg)
_(fAL,oFL)
cBL.wxXCkey=1
cBL.wxXCkey=3
hCL.wxXCkey=1
hCL.wxXCkey=3
_(hYK,fAL)
var o2K=_v()
_(hYK,o2K)
if(_oz(z,78,e,s,gg)){o2K.wxVkey=1
}
var lGL=_n('meituan-logo')
_rz(z,lGL,'logoClass',79,e,s,gg)
_(hYK,lGL)
var aHL=_mz(z,'bottom',['activeInfo',80,'bind:closeVoucher',1,'bind:selectedVoucher',2,'bind:submitOrder',3,'bind:submitValidatedOrder',4,'bind:successVoucher',5,'class',6,'currentBus',7,'currentXproduct',8,'defaultInsurance',9,'formDateWeek',10,'isMobileErr',11,'isOpenSubmitOrderPassengerAffirm',12,'isThenLatestReturnTime',13,'mobile',14,'orderdetailModalData',15,'preferentialPrice',16,'selectedPassengerLength',17,'selectedPassengerList',18,'singlePrice',19,'style',20,'submitOrderPassengerAffirmRemind',21,'totalPrice',22,'validatePassengerNum',23,'voucherList',24,'voucherModalData',25],[],e,s,gg)
_(hYK,aHL)
oZK.wxXCkey=1
oZK.wxXCkey=3
c1K.wxXCkey=1
c1K.wxXCkey=3
o2K.wxXCkey=1
_(oVK,hYK)
var tIL=_mz(z,'half-modal',['bind:rightbtnhandler',106,'modalData',1],[],e,s,gg)
_(oVK,tIL)
var eJL=_mz(z,'half-modal',['bind:leftbtnhandler',108,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
_(oVK,eJL)
var bKL=_mz(z,'half-modal',['bind:leftbtnhandler',111,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var oLL=_mz(z,'guardian-info',['bind:blurHandler',114,'bind:clearIdNumber',1,'bind:focusHandler',2,'bind:inputHandler',3,'guardian',4],[],e,s,gg)
_(bKL,oLL)
_(oVK,bKL)
var xML=_n('half-modal')
_rz(z,xML,'modalData',119,e,s,gg)
_(oVK,xML)
var oNL=_mz(z,'half-modal',['bind:leftbtnhandler',120,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
_(oVK,oNL)
var fOL=_mz(z,'half-modal',['bind:onRequestLx',123,'modalData',1],[],e,s,gg)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,125,e,s,gg)){cPL.wxVkey=1
}
var hQL=_v()
_(fOL,hQL)
if(_oz(z,126,e,s,gg)){hQL.wxVkey=1
}
cPL.wxXCkey=1
hQL.wxXCkey=1
_(oVK,fOL)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,127,e,s,gg)){fWK.wxVkey=1
var oRL=_mz(z,'epidemic-policy-notice',['bind:closePolicyModal',128,'epidemicPolicyInfo',1,'epidemicPolicyModalData',2,'scrollView',3,'tabIndex',4],[],e,s,gg)
_(fWK,oRL)
}
fWK.wxXCkey=1
fWK.wxXCkey=3
_(r,oVK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/buy/index.wxml'] = [$gwx72_XC_27, './bus-miniprogram/pages/buy/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/buy/index.wxml'] = $gwx72_XC_27( './bus-miniprogram/pages/buy/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/buy/index.js";define("bus-miniprogram/pages/buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var a,i=require("../../../@babel/runtime/helpers/defineProperty"),s=t(require("./buy-api")),r=t(require("../../../npm/date-fns/format/index.js")),n=t(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),o=t(require("./js/guardian-info")),c=t(require("./js/passenger-new")),d=t(require("./js/passenger-old")),u=t(require("./js/price")),l=require("../../common/route"),f=require("../../utils/tools"),h=t(require("../../utils/util")),g=require("../../common/pay"),p=t(require("../../common/subscribeMessage")),m=t(require("../../common/lx")),v=e(require("../../../npm/@mtfe/mt-weapp-city/index.js")),P=require("../../common/account"),b=t(require("../../utils/page")),I=require("../../config/project"),D=t(require("./order-err-codes")),S=require("../../../npm/@dp/owl-wxapp/es6/index.js"),L=t(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),T=require("../../config/business"),w=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),y=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,_="/bus/passenger-all-list",C="/bus/bus-mobile",O=w.getSystemInfoSync()||{},M=/iOS\s/.test(O.system||"")?"iphone":"android",N=-999,B=null;(0,b.default)(Object.assign({data:{token:"",isIPX:h.default.isIphoneX(),headerData:{showTitle:!0,title:"订单填写",isShowLeftArrow:!0,theme:"#f7f7f7",customBack:!0},navigationHeight:(0,f.getNavigationHeight)().navigationHeight,platform:M,currentBus:{},formDateWeek:"",mobile:"",isMobileErr:!1,refundInformation:[],passengersReady:!1,maxBuyLimit:5,selectedPassengerList:[],selectedPassengerLength:0,validatePassengerNum:0,AllPassengerList:[],optionPassengerList:[],lastPassengerList:[],isDeletePassengerIndex:-1,localAllPassenger:[],updateId:-1,deleteIndex:-1,hasOldPassenger:!1,cWidth:0,cHeight:0,buyPageActiveInfos:[],voucherList:[],voucherCurrent:{},activeInfo:{},insurance:{},ticketPrice:0,totalPrice:0,originalPrice:0,preferentialPrice:0,singlePrice:0,buyProportion:"",departureStationInfo:{},arrivalStationInfo:{},showNavBtn:!1,navBtnText:"",xproductList:[],currentXproduct:[],alreadyOrderId:"",repeatPassengerText:"",busInfo:"",isAllPassengerRepeat:"",insuranceList:[],defaultInsurance:null,hasShowInsuranceTips:!1,isFirstClick:!0,passengerListModalData:{rightBtnText:"确认",modalTitle:"选择乘客",isShow:!1,showCloseBtn:!0},orderdetailModalData:{rightBtnText:"确定",modalTitle:"金额明细",isShow:!1,isTips:!0,showCloseBtn:!0},noticeModalData:{rightBtnText:"知道了",isShow:!1,isTips:!0,showCloseBtn:!0},voucherModalData:{rightBtnText:"确定",modalTitle:"选择抵用券",isShow:!1,isCatchClose:!0,showCloseBtn:!0},passengerIncompleteModal:{rightBtnText:"确定",modalTitle:"温馨提示",isShow:!1,isTips:!0,showCloseBtn:!0},submitOrderModalData:{modalTitle:"行程冲突",isShow:!1,showCloseBtn:!0},tipsInfo:[],currentCity:null,alternativeScheduleForm:{isSelect:0,timeRange:""},alternativeSchedule:{isShow:0,timeRange:"",title:""},personalProtectionLawType:"0",guardian:{guardianName:"",guardianCardNo:""},personalInfoProtectAlarmModal:{rightBtnText:"我知道了",modalTitle:"温馨提示",isShow:!1,isTips:!0,showCloseBtn:!1},personalInfoProtectConfirmModal:{leftBtnText:"取消",rightBtnText:"确认并购票",modalTitle:"温馨提示",isShow:!1,isTips:!0,showCloseBtn:!1},guardianInfoModal:{leftBtnText:"取消",rightBtnText:"确认并购票",rightBtnDisabled:!0,isCatchClose:!0,modalTitle:"温馨提示",isShow:!1,isTips:!0,showCloseBtn:!1},tipsModalData:{rightBtnText:"确认",modalTitle:"美团汽车票温馨提示",isShow:!1,isTips:!0,isNeedReqLx:!0},tipModalcontext:"",showNoticeTips:!1,showVoucherTips:!1,tipsCouponRemind:null,currentTip:null,canScroll:!0,scrollTop:0,pageFrom:"",nichePlaceholder:!0,epidemicPolicyModalData:{isShow:!1,isNeedReqLx:!0,showCloseBtn:!0,hideBottomBtn:!0,slotStyle:"margin-bottom: 0; overflow-y: hidden; max-height: 70vh; padding-bottom: ".concat(h.default.isIphoneX()?"92rpx":"24rpx")},epidemicPolicyTabIndex:0,epidemicPolicyInfo:null,isOpenSubmitOrderPassengerAffirm:0,submitOrderPassengerAffirmRemind:"",isThenLatestReturnTime:0,isThenStartWarningLine:0,currentReturnChargeFee:null},onLoad:function(){var e=w.getStorageSync("/bus/current-bus")||{};w.setStorageSync(C,""),w.setStorageSync("/bus/max-buy-limit",e.maxBuyLimit||5),e&&e.priceChange&&w.showToast({title:"车站票价发生变更，当前已为您展示最新票价",icon:"none",duration:2500}),this.setData({currentBus:e,formDateWeek:this.getWeek(e),maxBuyLimit:e.maxBuyLimit,lastPassengerList:w.getStorageSync("/bus/passenger-last-list")||[],hasOldPassenger:Boolean(this.data.lastPassengerList)}),this.initData(!0),this.getPassengerList(!0),(0,f.channelEmit)(this,"getPageFrom","buy")},onShow:function(){var e=this;L.default.on("modalShowChange",this.modalShowChange),(0,P.checkAccount)().then((function(){m.default.trafficPageView("40009232"),e.data.hasShowInsuranceTips?e.submitOrder(!0):(e.data.hasOldPassenger&&"passengerChange"===e.data.pageFrom&&e.getPassengerList(!1),e.setData({pageFrom:""}))})).catch((function(){w.showToast({title:"请先登录美团",icon:"none",duration:2e3}),e.setData({pageFrom:""})}))},onHide:function(){m.default.pageDisappear("40009232"),L.default.off("modalShowChange",this.modalShowChange)},onShareAppMessage:function(e){return m.default.trafficModuleClick("b_traffic_9kndauyk_mc"),(0,l.onShareAppMessage)(e)},modalShowChange:function(e){this.setData({canScroll:!e})},navigateBack:function(){w.navigateBack()},goStationPage:function(){(0,l.goStationPage)(this.data.departureStationInfo,this.data.arrivalStationInfo)},getNavBtnText:function(e){return e&&2===e.stationType?"站点地址":"车站地址"},initData:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=(new Date).getTime();t&&w.showLoading({title:""});var i={mtScheduleNo:this.data.currentBus.mtScheduleNo,orderPrice:this.getOriginalPrice(),place:this.data.currentBus.place||T.PRODUCT_TAB_ENTRANCE.ENTRANCE_NORMAL};return(0,P.getToken)().then((function(r){var n=r.token;return s.default.getData(i).then((function(i){var s=(new Date).getTime();if(t&&m.default.trafficModuleView("b_traffic_vkyhk7vd_mv",{loading_time:s-a}),e.data.xproductList.length<=0){var r=e.getInsuranceData(i.productInfo&&i.productInfo.insuranceList);e.setData({alternativeSchedule:i.alternativeSchedule||{},alternativeScheduleForm:{isSelect:0,timeRange:i.alternativeSchedule&&i.alternativeSchedule.timeRange},buyProportion:i.productInfo&&i.productInfo.buyProportion,xproductList:i.productInfo&&i.productInfo.productList,insuranceList:r.insuranceList,defaultInsurance:r.defaultInsurance})}var o=e.getVoucherList(i.buyPageActiveInfos),c=h.default.isValidStationInfo(i.departureStationInfo),d=e.getNavBtnText(i.departureStationInfo),u=w.getStorageSync(C)||e.getMobile(i.defaultPhone||"");m.default.trafficModuleView("b_traffic_8as7vb74_mv",{status:u?1:0});var l={},f=!1;i.resourceNiche&&(e.initEpidemicPolicyModal(i.resourceNiche),l.resourceNiche=i.resourceNiche,(i.resourceNiche.tipsPopList||i.resourceNiche.tipsJumpList)&&(f=!0)),i.couponRemind&&(l.couponRemind=i.couponRemind,f=!0),i.topTips&&(l.ticketRemindText=i.topTips.title,f=!0),e.setData({mobile:u,departureStationInfo:i.departureStationInfo,arrivalStationInfo:i.arrivalStationInfo,showNavBtn:c,navBtnText:d,buyPageActiveInfos:i.buyPageActiveInfos||[],voucherList:o,activeInfo:o[0]||{},refundInformation:i.refundInformation||[],token:n,tipsInfo:l,nichePlaceholder:f,isOpenSubmitOrderPassengerAffirm:i.isOpenSubmitOrderPassengerAffirm,submitOrderPassengerAffirmRemind:i.submitOrderPassengerAffirmRemind,isThenLatestReturnTime:i.isThenLatestReturnTime,isThenStartWarningLine:i.isThenStartWarningLine,currentReturnChargeFee:i.currentReturnChargeFee||""},(function(){e.getPrice()})),w.hideLoading()})).catch((function(t){w.hideLoading(),m.default.trafficModuleView("b_traffic_qy6r9u7o_mv",{custom:{error_cause:t.message||t.msg}}),e.getPrice()}))}))},initVoucherData:function(){var e=this,t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=this.getVoucherList(this.data.buyPageActiveInfos),i=this.data.activeInfo||{};if(i&&i.activeId){var s=a&&a.filter((function(e){return e.available}))||[];if(0!==s.length){a.forEach((function(e){Object.assign(e,{selected:e.activeId===i.activeId&&i.selected})}));var r=a.filter((function(e){return e.available&&e.selected}))||[];a&&a[0]&&a[0].available&&0===r.length&&(a[0].selected=i.selected,i=a[0]||{})}else i=a[0]||{}}else i=a[0]||{};this.setData({voucherList:a,activeInfo:i},(function(){t&&e.getPrice()}))},getWeek:function(e){var t=(0,r.default)(e.departureDateStr,"MM月DD日"),a=new Date(e.departureDateStr),i="周"+"日一二三四五六".charAt(a.getDay()),s="";switch((0,n.default)(new Date,a)){case 0:i="今天";break;case-1:i="明天"}return 1!==e.scheduleType&&(s=e.departureTimeStr),"".concat(t,"  ").concat(i," ").concat(s)},getBusInfo:function(e){var t=(0,r.default)(e.departureDateStr,"MM月DD日"),a="";1!==e.scheduleType&&(a=e.departureTimeStr);var i=e.departureStation,s=e.arrivalStation;return"".concat(t," ").concat(a," ").concat(i,"-").concat(s)},getMobile:function(e){return e},getIdNumber:function(e){return e},inputMobile:function(e){this.setData({mobile:this.getMobile(e.detail)})},blurMobile:function(e){var t=this;this.setData({isMobileErr:e.detail},(function(){t.initVoucherData()}))},clearMobile:function(){this.setData({mobile:""})},getInsuranceData:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];if(e&&e.length){var t=e.map((function(e){return Object.assign(e,{checked:!1})}));return t.push({productId:-1,ruleId:-1,title:"意外险",subTitleFUnSelect:"不买保险",subTitleFSelect:"不买保险",tagList:[],price:0,bubbleBox:"",useDesc:"",insureDescUrl:"",defaultDisplay:0,checked:!1}),{insuranceList:t,defaultInsurance:t.find((function(e){return e&&"1"===e.defaultDisplay}))}}return{insuranceList:[],defaultInsurance:null}},selectedInsurance:function(e){this.setData({defaultInsurance:Object.assign({},e.detail)}),this.getPrice()},getVoucherList:function(e){var t=this;if(e&&e[0]&&e[0].list){var a=[],i=[];return e[0].list.forEach((function(e){!t.data.isMobileErr&&e.priceLimit<=t.getTicketPrice()?(Object.assign(e,{selected:!1,available:!0}),a.push(e)):(Object.assign(e,{selected:!1,available:!1}),i.push(e))})),a&&a[0]&&(a[0].selected=!0),a.concat(i)}return[]},selectedVoucher:function(e){var t=this,a=e.detail.value;if(a.available){var i=this.data.voucherList.map((function(e){if(e.activeId===a.activeId){var i=Object.assign({},e,{selected:!e.selected});return t.setData({voucherCurrent:i}),i}return Object.assign({},e,{selected:!1})}));this.setData({voucherList:i})}},successVoucher:function(){this.data.voucherCurrent.activeId&&(this.setData({activeInfo:this.data.voucherCurrent}),this.getPrice())},closeVoucher:function(){var e=this,t=this.data.voucherList.map((function(t){return t.activeId===e.data.activeInfo.activeId&&e.data.activeInfo.selected?Object.assign({},t,{selected:!0}):Object.assign({},t,{selected:!1})}));this.setData({voucherList:t,voucherCurrent:{}})},mergerPassenger:function(e,t){return t.map((function(t){return t.isChecked=Boolean(t.isChecked||e.find((function(e){return t.id===e.id&&e.isChecked}))),t}))},getLSPassengers:function(){return w.getStorageSync(_)||[]},getPassengerList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];return s.default.passenger().then((function(a){m.default.trafficModuleView("b_traffic_gvvt907r_mv",{passenger_num:a.length});var i=e.mergerPassenger(e.getLSPassengers(),a),s=i.map((function(e){return e.isChecked=!!e.isChecked&&e.isChecked,e}));e.setData({passengersReady:!0,AllPassengerList:s.map((function(t){return Object.assign(t,{idNumber:e.getIdNumber(t.idNumber)})}))},(function(){e.showPassengerList(),w.setStorageSync(_,e.data.AllPassengerList)})),i.length<1?e.setData({hasOldPassenger:!1,selectedPassengerList:[{passengerName:"",idNumber:"",isShowDelete:!1,isFocusCard:!1,isFocusName:!1}],selectedPassengerLength:1}):(e.setData({hasOldPassenger:!0}),e.getOptionsPassengers(!0),e.getSelectedPassenger(!0)),t?i.length<1?m.default.trafficModuleView("b_traffic_g60l0q7c_mv",{chosen_count:-999}):m.default.trafficModuleView("b_traffic_g60l0q7c_mv",{chosen_count:N}):e.initVoucherData()})).catch((function(e){S.owl.error.pushError({sec_category:"bus/buy/getPassengerList",content:e,category:"ajaxError"},!0)}))},getOptionsPassengers:function(){var e,t,s,r=this,n=arguments.length>0&&void 0!==arguments[0]&&arguments[0],o=arguments.length>1&&void 0!==arguments[1]&&arguments[1],c=this.data.AllPassengerList.map((function(e){return e.id}))||[];if(n){for(var d=this.data.lastPassengerList&&this.data.lastPassengerList.splice(0,this.data.maxBuyLimit),u=d.length;u--;)if(-1===c.indexOf(d[u].id))d.splice(u,1);else if(c.indexOf(d[u].id)>-1){var l=c.indexOf(d[u].id);a="AllPassengerList["+l+"].isChecked",this.setData(i({},a,!0),(function(){w.setStorageSync(_,r.data.AllPassengerList)}))}return(e=this.data.AllPassengerList.filter((function(e){return e.id&&e.isChecked}))||[]).length<1&&(e.push(this.data.AllPassengerList[0]),a="AllPassengerList[0].isChecked",this.setData(i({},a,!0),(function(){w.setStorageSync(_,r.data.AllPassengerList)}))),t=this.data.AllPassengerList.filter((function(e){return e.id&&!e.isChecked})),s=e.concat(t),this.setData({optionPassengerList:s.slice(0,5)}),void(N=e.length)}if(o){for(var f=this.data.selectedPassengerList.length;f--;)-1===c.indexOf(this.data.selectedPassengerList[f].id)&&this.data.selectedPassengerList.splice(f,1);return e=this.data.selectedPassengerList,t=this.data.AllPassengerList.filter((function(e){return e.id&&!e.isChecked})),s=e.concat(t),void this.setData({optionPassengerList:s.slice(0,5)})}var h=this.data.optionPassengerList.map((function(e){return e.id}))||[];this.data.AllPassengerList.forEach((function(e){var t=h.indexOf(e.id);t>-1&&(a="optionPassengerList["+t+"]",r.setData(i({},a,e)))}))},getSelectedPassenger:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],a=[];t.length>0?(a=t.map((function(e){return e.isChecked=!0,e})),this.setData({selectedPassengerList:a,selectedPassengerLength:a.length})):e?((a=this.data.AllPassengerList.filter((function(e){return e.isChecked}))).length<1&&a.push(this.data.AllPassengerList[0]),this.setData({selectedPassengerList:a,selectedPassengerLength:a.length})):this.setData({selectedPassengerList:[],selectedPassengerLength:0}),this.getPrice(),w.setStorageSync("/bus/select-passenger-length",this.data.selectedPassengerLength)},changePassengers:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];w.setStorageSync(_,this.data.AllPassengerList),this.getSelectedPassenger(!1,e),this.getOptionsPassengers(!1,t),this.initVoucherData()},isRepeatIdNumber:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.selectedPassengerList,t=[],a=!1;return e.forEach((function(e){t.includes(e.idNumber.replace(/\s+/g,""))?a=!0:t.push(e.idNumber.replace(/\s+/g,""))})),a},validateOrder:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data.selectedPassengerList,t=!0,a=/^1[3456789]\d{9}$/,i=[],s="",r=e.map((function(e,t){return e.passengerName&&e.idNumber?h.default.verifyPassengerName(e.passengerName)?!h.default.test(e.idNumber.replace(/\s+/g,""),"personId")&&(i[t]="乘车人身份证号校验失败",!0):(i[t]="乘车人姓名校验失败",!0):(e.passengerName?i[t]="乘车人身份证号校验失败":i[t]="乘车人姓名校验失败",!0)}));if(this.data.selectedPassengerLength<=0)s="没有选择乘车人",w.showToast({title:"请选择乘车人",icon:"none"}),t=!1;else if(r.findIndex((function(e){return!0===e}))>-1){var n=r.findIndex((function(e){return!0===e}));s=i[n];var o=this.data.passengerIncompleteModal;this.setData({passengerIncompleteModal:Object.assign(o,{isShow:!0})}),t=!1}else this.data.selectedPassengerLength>this.data.maxBuyLimit?(s="超过乘车人数量",w.showToast({title:"每笔订单限".concat(this.data.maxBuyLimit,"人"),icon:"none"}),t=!1):0===this.data.mobile.replace(/\s+/g,"").length?(s="手机号校验失败",w.showToast({title:"请输入手机号码",icon:"none"}),t=!1):a.test(this.data.mobile.replace(/\s+/g,""))?this.isRepeatIdNumber()&&(s="乘车人身份证号一致",w.showToast({title:"乘车人身份证号一致，请删除其中重复乘车人信息再提交订单",icon:"none"}),t=!1):(s="手机号校验失败",w.showToast({title:"请输入正确的手机号码",icon:"none"}),t=!1);return t||m.default.trafficModuleView("b_traffic_0q5pkvip_mv",{error_cause:s}),t},gotoInsuranceTying:function(e){var t=e.selectedPassengerList,a=e.token,i=e.defaultInsurance,s=i.insureComplianceUrl,r=i.insuranceId,n=i.price,o=i.productPrice,c=t&&t.map((function(e){return{cardType:0,cardId:e.idNumber,name:e.passengerName}}));this.setData({hasShowInsuranceTips:!0}),(0,l.openPageH5)("".concat(s,"?confirmText=&token=").concat(a,"&packageId=").concat(r,"&business=bus&price=").concat(100*(n||o),"&beneficiaries=").concat(encodeURIComponent(JSON.stringify(c))))},submitValidatedOrder:function(){this.submitOrderDebounce(!0)},submitOrderDebounce:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.data.isFirstClick&&this.setData({isFirstClick:!1},(function(){e.submitOrder(t)}))},selectedAlternativeCoach:function(e){var t=Object.assign({},this.data.alternativeScheduleForm,{isSelect:e.detail?1:0});this.setData({alternativeScheduleForm:t})},submitOrder:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];m.default.trafficModuleClick("b_traffic_0tk6ztq3_mc"),this.setData({personalProtectionLawType:"0"});var t=this.data.selectedPassengerList.filter((function(e){return h.default.validatePassenger(e)||e.isChecked&&e.id}));return!0===e&&this.validateOrder(t)?this.postOrder(!0,t):this.validateOrder()?this.postOrder(!0):this.closeDebounce(),!1},postOrder:function(){var e=this,t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.data.selectedPassengerList||[],r=this.data,n=r.defaultInsurance,o=void 0===n?{}:n,c=r.currentXproduct,d=void 0===c?[]:c,u=r.hasShowInsuranceTips,l=r.token,f=r.maxBuyLimit,h=[],g=o||{},p=g.checked,P=g.ruleId,b=g.productId,S=g.insureComplianceUrl;if(p&&-1!==P&&S){if(!u&&t)return this.gotoInsuranceTying({selectedPassengerList:a,token:l,defaultInsurance:o});h.push({productId:b,productRuleId:P}),this.setData({hasShowInsuranceTips:!1})}var L=this.data.currentBus||{},y=L.productList,_=void 0===y?[]:y,O=_.find((function(e){return e.insureComplianceUrl&&e.insuranceId}));if(O){if(!u&&t)return this.gotoInsuranceTying({selectedPassengerList:a,token:l,defaultInsurance:O});this.setData({hasShowInsuranceTips:!1})}var M={personalProtectionLawType:this.data.personalProtectionLawType};"3"===this.data.personalProtectionLawType&&(M.guardianName=this.data.guardian.guardianName,M.guardianCardNo=this.data.guardian.guardianCardNo);var N=d.map((function(e){return{productId:e.productId,productRuleId:e.ruleId}}));h=h.concat(N);var B=_&&_.map((function(e){return{productId:e.productId,productRuleId:e.productRuleId}})),x={mtScheduleNo:this.data.currentBus.mtScheduleNo,departureCity:this.data.currentBus.departureCityName,departureStation:this.data.currentBus.departureStation,arrivalCity:this.data.currentBus.arrivalCityName,arrivalStation:this.data.currentBus.arrivalStation,departureDateStr:this.data.currentBus.departureDateStr,departureTimeStr:this.data.currentBus.departureTimeStr,passengers:a.map((function(e){return Object.assign(e,{idNumber:e.idNumber.replace(/\s+/g,"")})})),contactPhone:this.data.mobile.replace(/\s+/g,""),totalAmount:this.data.totalPrice.toString(),activeId:this.data.activeInfo&&this.data.activeInfo.selected?this.data.activeInfo.activeId:"",activeType:this.data.activeInfo&&this.data.activeInfo.selected?this.data.activeInfo.activeType:"",activePrice:this.data.activeInfo&&this.data.activeInfo.selected?this.data.activeInfo.activePrice:"",plaform:this.data.platform,coachSource:I.APP_SOURCE,productVoList:h.concat(B),alternativeSchedule:this.data.alternativeScheduleForm,protectionLawInfo:M};return s.default.orders(x).then((function(t){if(0===t.status){var s=t.data&&t.data.orderId;return w.setStorageSync("/bus/passenger-last-list",a),w.setStorageSync("/bus/max-buy-limit",f),w.setStorageSync(C,""),setTimeout((function(){e.getPassengerList(!1)}),3e3),v.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:T.TokenScene.BUY_PAGE_GET_LOCAL_CITY}}).then((function(t){e.gotoPay(s,t&&t.id)})).catch((function(){e.gotoPay(s,"")}))}if(t.status===D.default.REPEAT_ORDER&&t.data&&t.data.alreadyOrderId)return e.showRepeatOrderModal(t.data),e.closeDebounce(),!0;if(t.status===D.default.PASSENGER_UNDER_12||t.status===D.default.NEED_AUTHORIZARION||t.status===D.default.NEED_GUARDIAN_INFO){var r=t.data&&t.data.protectionLawInfo&&t.data.protectionLawInfo.personalProtectionLawType;return e.setData({personalProtectionLawType:r}),e.showPersonalInfoModals(r),e.closeDebounce(),!0}if(t.status===D.default.GUARDIAN_INFO_INVALIDE||t.status===D.default.GUARDIAN_UNDER_18)return e.setData(i(i({},"guardian.isErrMsg",804===t.status?1:2),"guardianInfoModal.rightBtnDisabled",!0)),e.closeDebounce(),!0;var n="知道了",o=null;t.status===D.default.LATE_FOR_DEPARTURE&&(n="更换车次",o=function(e){e.confirm&&w.navigateBack()}),t.status===D.default.IDENTITY_ERROR&&e.handleIdentityError(t.data||{}),w.showModal({title:"提示",content:t.message||t.msg,showCancel:!1,confirmText:n,success:o}),e.initData(),e.closeDebounce()})).catch((function(t){m.default.trafficModuleView("b_traffic_tgrajdli_mv",{custom:{error_cause:t.message||t.msg}}),e.initData(),e.closeDebounce()})),!1},handleIdentityError:function(e){var t=e.unRealPassengerName,a=e.unRealPassengerCardNo,i=0,s=this.data.selectedPassengerList.map((function(e,s){return e.passengerName===t&&e.idNumber===a?(i=s,Object.assign(e,{canFold:!1,isErrCard:!0,isErrCardCopy:!0,isErrName:!0,isErrNameCopy:!0})):e}));s=this.data.selectedPassengerList.map((function(e,t){return Object.assign({},e,{canFold:h.default.validatePassenger(e)&&i>t})})),this.setData({scrollTop:75*(i+1)-30}),this.changePassengers(s,!1)},closeDebounce:function(){this.setData({isFirstClick:!0})},showPersonalInfoModals:function(e){"1"===e?this.showPersonalInfoProtectAlarmModal():"2"===e?this.showPersonalInfoProtectConfirmModal():"3"===e&&this.showGuardianInfoModal()},showPersonalInfoProtectAlarmModal:function(){m.default.trafficModuleView("b_traffic_709sov70_mv"),this.setData({personalInfoProtectAlarmModal:Object.assign(this.data.personalInfoProtectAlarmModal,{isShow:!0})})},personalInfoProtectAlarmBtnHandler:function(){m.default.trafficModuleClick("b_traffic_c7k7e5zb_mc")},showPersonalInfoProtectConfirmModal:function(){m.default.trafficModuleView("b_traffic_oxawbbwz_mv"),this.setData({personalInfoProtectConfirmModal:Object.assign(this.data.personalInfoProtectConfirmModal,{isShow:!0})})},personalInfoProtectConfirmLeftBtnHandler:function(){m.default.trafficModuleClick("b_traffic_j0chiesh_mc")},personalInfoProtectConfirmRightBtnHandler:function(){m.default.trafficModuleClick("b_traffic_52832eri_mc"),this.postOrder(!1)},showGuardianInfoModal:function(){m.default.trafficModuleView("b_traffic_d9992lee_mv"),this.setData({guardianInfoModal:Object.assign(this.data.guardianInfoModal,{isShow:!0})})},guardianInfosubmitLeftBtnHandler:function(){m.default.trafficModuleClick("b_traffic_wc64vacj_mc")},guardianInfosubmitRightBtnHandler:function(){m.default.trafficModuleClick("b_traffic_qzzsdkt6_mc"),this.postOrder(!1)},showRepeatOrderModal:function(e){m.default.trafficModuleView("b_traffic_gq6mw38p_mv");var t=e.alreadyOrderId,a=e.ticketVoList,i="",s="",r=!1,n="",o=w.getStorageSync("/bus/current-bus")||{},c=this.getBusInfo(o);a.length===this.data.selectedPassengerLength?(i="返回上一页面",s="去查看我的订单",r=!0):(i="去查看我的订单",s="修改乘车人",a.forEach((function(e,t){n=0===t?n+e.passengerName:n+"、"+e.passengerName}))),this.setData({alreadyOrderId:t,isAllPassengerRepeat:r,repeatPassengerText:n,busInfo:c,submitOrderModalData:Object.assign(this.data.submitOrderModalData,{rightBtnText:s,leftBtnText:i,isShow:!0})})},submitOrderModalLeftBtnHandler:function(e){m.default.trafficModuleClick("b_traffic_eiu8iyj0_mc",{message:e.detail}),this.data.isAllPassengerRepeat?w.navigateBack():this.goToAlreadyOrderDetail()},submitOrderModalRightBtnHandler:function(e){m.default.trafficModuleClick("b_traffic_eiu8iyj0_mc",{message:e.detail}),this.data.isAllPassengerRepeat&&this.goToAlreadyOrderDetail()},goToAlreadyOrderDetail:function(){var e=this.data.alreadyOrderId;e&&(0,l.goToOrderDetail)({orderId:e,isOrderProcess:!0})},gotoPay:function(e,t){var a=this;return(0,g.Pay)({orderId:e,cityId:t}).then((function(){return(0,p.default)().then((function(){a.initData(),a.closeDebounce(),(0,l.goToOrderDetail)({orderId:e,isOrderProcess:!0})})).catch((function(){a.initData(),a.closeDebounce(),(0,l.goToOrderDetail)({orderId:e,isOrderProcess:!0})}))})).catch((function(){a.initData(),a.closeDebounce(),(0,l.goToOrderDetail)({orderId:e,isOrderProcess:!0})}))},chooseXproduct:function(e){this.setData({currentXproduct:e.detail}),this.getPrice()},filterAbleDate:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.length?e.filter((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return Boolean(e.title)})):e},onRequestLx:function(){var e=this.data.currentTip;this.data.showNoticeTips&&m.default.trafficModuleClick("b_traffic_xrgj03ii_mc",{exchange_resource_id:e&&e.id||"",message:e&&e.title||""})},setTipsModalData:function(e){this.setData({tipsModalData:e.detail})},setTipsData:function(e){var t=e.detail;if(t){var a=t.tipModalcontext,i=t.showNoticeTips,s=t.showVoucherTips,r=t.tipsCouponRemind;this.setData({tipModalcontext:a,showNoticeTips:i,showVoucherTips:s,tipsCouponRemind:r})}},setCurrentTip:function(e){this.setData({currentTip:e.detail})},goNotice:function(){(0,l.openPageH5)(I.Agreement_URL)},initEpidemicPolicyModal:function(e){this.setData({epidemicPolicyInfo:e.preventionInfo||{}})},showEdidemicPolicyModal:function(){B=Date.now();var e=this.data.currentBus||{},t=e.departureCityName,a=e.arrivalCityName,i=e.departureDateStr;m.default.trafficModuleView("b_traffic_csxbzhl7_mv",{arrive_name:a,depart_time:i,depart_name:t}),this.setData({epidemicPolicyModalData:Object.assign(this.data.epidemicPolicyModalData,{isShow:!0})})},closePolicyModal:function(){var e=this,t=this.data.currentBus||{},a=t.departureCityName,i=t.arrivalCityName,s=t.departureDateStr;m.default.trafficModuleView("b_traffic_lbe0k6rq_mv",{exposure_duration:B?Date.now()-B:"",arrive_name:i,depart_time:s,depart_name:a}),w.nextTick((function(){e.setData({epidemicPolicyModalData:Object.assign(e.data.epidemicPolicyModalData,{isShow:!1})})}))}},c.default,d.default,o.default,u.default),y);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/buy/index.js'});require("bus-miniprogram/pages/buy/index.js");$gwx72_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_28 || [];
function gz$gwx72_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_28=true;
var x=['./bus-miniprogram/pages/calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_28_1()
var oTL=_mz(z,'custom-navigation',['bind:navigateBack',0,'headerData',1],[],e,s,gg)
_(r,oTL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/calendar/index.wxml'] = [$gwx72_XC_28, './bus-miniprogram/pages/calendar/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/calendar/index.wxml'] = $gwx72_XC_28( './bus-miniprogram/pages/calendar/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/calendar/index.js";define("bus-miniprogram/pages/calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=a(require("../../../npm/date-fns/format/index.js")),e=require("../../utils/tools"),i=a(require("../../../npm/date-fns/start_of_today/index.js")),s=a(require("../../../npm/date-fns/start_of_month/index.js")),n=a(require("../../../npm/date-fns/start_of_week/index.js")),d=a(require("../../../npm/date-fns/end_of_day/index.js")),o=a(require("../../../npm/date-fns/end_of_month/index.js")),r=a(require("../../../npm/date-fns/end_of_week/index.js")),l=a(require("../../../npm/date-fns/add_days/index.js")),u=a(require("../../../npm/date-fns/add_months/index.js")),f=a(require("../../../npm/date-fns/add_weeks/index.js")),h=a(require("../../../npm/date-fns/is_before/index.js")),p=a(require("../../../npm/date-fns/is_equal/index.js")),c=a(require("../../../npm/date-fns/is_same_day/index.js")),D=a(require("../../../npm/date-fns/is_same_month/index.js")),y=a(require("../../../npm/date-fns/is_within_range/index.js")),m=a(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),v=a(require("../../../npm/date-fns/difference_in_days/index.js")),b=a(require("./calendar-api")),g=a(require("../../utils/page")),_=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),q=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,g.default)({data:{navigationHeight:(0,e.getNavigationHeight)().navigationHeight,headerData:{title:"日历",theme:"rgba(247,247,247,1)",isShowLeftArrow:!0,customBack:!0,arrowUrl:"https://p1.meituan.net/travelcube/05fe9a2a852ac7485c741d91e6174d661028.png"},avaliableDispatchDays:29,avaliableReserveDays:0,avaliableDispatchDayRanges:[],startDate:"",completionMonth:!1,dayTips:[],months:[],today:"",lastVisableDay:"",dispatchDay:""},onLoad:function(a){var t=a.avaliableDispatchDays,e=void 0===t?29:t,i=a.avaliableReserveDays,s=void 0===i?0:i,n=a.avaliableDispatchDayRanges,d=void 0===n?[]:n,o=a.startDate,r=void 0===o?"":o,l=a.completionMonth,u=void 0!==l&&l;this.setData({avaliableDispatchDays:Number(e),avaliableReserveDays:Number(s),avaliableDispatchDayRanges:d,startDate:r,completionMonth:u}),this.initCalendarData()},initCalendarData:function(){var a=this,t=_.getStorageSync("holiday");if(t){var e=t&&t.dateList&&t.dateList.map((function(a){return{color:1===a.style?"rgba(0,0,0,0.84)":"#DA9900",date:a.date,topTip:1===a.style||2===a.style?a.icon:"",topColor:"#DA9900",content:a.holiday}}));this.setData({dayTips:e},(function(){a.setData({months:a.getMonths()})}))}else b.default.holiday({}).then((function(t){_.setStorageSync("holiday",t);var e=t&&t.dateList&&t.dateList.map((function(a){return{color:1===a.style?"rgba(0,0,0,0.84)":"#DA9900",date:a.date,topTip:1===a.style||2===a.style?a.icon:"",topColor:"#DA9900",content:a.holiday}}));a.setData({dayTips:e},(function(){a.setData({months:a.getMonths()})}))}))},getMonths:function(){var a=this,t=(0,i.default)(),e=(0,d.default)((0,l.default)((0,i.default)(),this.data.avaliableDispatchDays+(this.data.avaliableReserveDays||0))),n=(0,m.default)((0,o.default)(e),e);this.data.completionMonth&&(e=(0,l.default)(e,n)),this.setData({today:t,lastVisableDay:e,dispatchDay:this.getDispatchDay()});for(var r=[],f=(0,s.default)(t);(0,h.default)(f,e);f=(0,u.default)(f,1)){var p=(0,D.default)(f,t)?t:f,c=(0,D.default)(f,e)?e:(0,o.default)(f);r.push(this.getMonth(p,c))}var y=0;return r.forEach((function(t){return t.weeks.forEach((function(t){return t.days.forEach((function(t){if(t.shouldShow){var e=a.data.avaliableDispatchDays+(a.data.avaliableReserveDays||0);y>a.data.avaliableDispatchDays&&y<=e?t.isAvaliableReserveDay=!0:a.data.completionMonth&&y>e&&(t.disabled=!0),y+=1}t.tips=a.getDayTips(t)}))}))})),r},getMonth:function(a,e){for(var i={text:(0,t.default)(a,"YYYY年M月"),startDate:a,endDate:e,weeks:[]},s=(0,n.default)(a);(0,h.default)(s,e);s=(0,f.default)(s,1))i.weeks.push(this.getWeek(s,(0,r.default)(s),a));return i},getWeek:function(a,t,e){for(var i={startDate:a,endDate:t,days:[]},s=i.startDate;(0,h.default)(s,t);s=(0,l.default)(s,1))i.days.push(this.getDay(s,e));return i},getDay:function(a,e){var i=(0,D.default)(a,e)&&(0,h.default)(a,this.data.lastVisableDay)&&((0,h.default)(this.data.today,a)||(0,p.default)(this.data.today,a)),s={date:String(a),shouldShow:i,isDispatchDay:(0,c.default)(a,this.data.dispatchDay)&&i,text:(0,t.default)(a,"D"),bottomTip:(0,c.default)(a,this.data.dispatchDay)&&i?"出发":""};return this.data.avaliableDispatchDayRanges&&this.data.avaliableDispatchDayRanges.length&&(s.disabled=this.data.avaliableDispatchDayRanges.every((function(t){return!(0,y.default)(a,t.startDate,t.endDate)}))),s},getDayTips:function(a){var t={};if(a.shouldShow){var e=a.date;switch((0,v.default)(e,this.data.today)){case 0:t.content="今天";break;case 1:t.content="明天"}this.data.dayTips.forEach((function(i){(0,c.default)(i.date,e)&&(t.topTip=i.topTip,t.topTip&&i.topColor&&(a.topTipColor=i.topColor),i.content&&(t.content=i.content),t.color=i.color,t.bottomTip=i.tip||i.bottomTip,t.bottomTip&&i.bottomColor&&(a.bottomTipColor=i.bottomColor))})),(0,c.default)(this.data.dispatchDay,e)&&(a.topTipColor="rgba(0,0,0,0.84)",a.bottomTipColor="rgba(0,0,0,0.84)",t.color="rgba(0,0,0,0.84)",t.bottomTip=a.bottomTip)}return t},getDispatchDay:function(){var a=new Date;return new Date(this.data.startDate)||(0,l.default)(a,1)},onSelectDispatchDay:function(a){var t=a.currentTarget.dataset.day;!t.disabled&&t.shouldShow&&((0,e.channelEmit)(this,"onDateSelect",{date:String(t.date)}),_.navigateBack())},navigateBack:function(){_.navigateBack()}},q);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/calendar/index.js'});require("bus-miniprogram/pages/calendar/index.js");$gwx72_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_29 || [];
function gz$gwx72_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city'])
Z([[6],[[7],[3,'cityItem']],[3,'cityList']])
Z([3,'index'])
Z([3,'selectCity'])
Z([[2,'?:'],[[7],[3,'isCitiesLoading']],[1,'skeleton-item skeleton-content'],[1,'item']])
Z([[9],[[8],'cityName',[[6],[[7],[3,'city']],[3,'cityName']]],[[8],'cityCode',[[6],[[7],[3,'city']],[3,'cityCode']]]])
Z([[7],[3,'isCitiesLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_29=true;
var x=['./bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_29_1()
var aVL=_v()
_(r,aVL)
var tWL=function(bYL,eXL,oZL,gg){
var o2L=_mz(z,'view',['catchtap',3,'class',1,'data-city',2],[],bYL,eXL,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,6,bYL,eXL,gg)){f3L.wxVkey=1
}
f3L.wxXCkey=1
_(oZL,o2L)
return oZL
}
aVL.wxXCkey=2
_2z(z,1,tWL,e,s,gg,aVL,'city','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.wxml'] = [$gwx72_XC_29, './bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.wxml'] = $gwx72_XC_29( './bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/city-item-wx-dynamic/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.js";define("bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{cityItem:{type:Object},isCitiesLoading:{type:Boolean,default:!0}},data:{},methods:{selectCity:function(t){var e=t.currentTarget.dataset.city;this.triggerEvent("clickAllCityItem",e)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.js'});require("bus-miniprogram/pages/city/components/city-item-wx-dynamic/index.js");$gwx72_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_30 || [];
function gz$gwx72_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_30=true;
var x=['./bus-miniprogram/pages/city/components/highlight-name/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_30_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/highlight-name/index.wxml'] = [$gwx72_XC_30, './bus-miniprogram/pages/city/components/highlight-name/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/highlight-name/index.wxml'] = $gwx72_XC_30( './bus-miniprogram/pages/city/components/highlight-name/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/highlight-name/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/highlight-name/index.js";define("bus-miniprogram/pages/city/components/highlight-name/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{highlightInfo:{type:Array,observer:function(){this.getHighlightList(this.properties.name,this.properties.highlightInfo)}},name:{type:String,observer:function(){this.getHighlightList(this.properties.name,this.properties.highlightInfo)}}},data:{nameArray:[]},methods:{getHighlightList:function(t,i){var e=[],h=0;i.forEach((function(i){var s=i.startIndex,r=i.endIndex;h!==s&&e.push({namePart:t.slice(h,s),isHighlight:!1}),e.push({namePart:t.slice(s,r),isHighlight:!0}),h=r})),h!==t.length&&e.push({namePart:t.slice(h,t.length),isHighlight:!1}),this.setData({nameArray:e})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/highlight-name/index.js'});require("bus-miniprogram/pages/city/components/highlight-name/index.js");$gwx72_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_31 || [];
function gz$gwx72_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'_historyList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_31=true;
var x=['./bus-miniprogram/pages/city/components/history-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_31_1()
var o6L=_v()
_(r,o6L)
if(_oz(z,0,e,s,gg)){o6L.wxVkey=1
}
o6L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/history-box/index.wxml'] = [$gwx72_XC_31, './bus-miniprogram/pages/city/components/history-box/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/history-box/index.wxml'] = $gwx72_XC_31( './bus-miniprogram/pages/city/components/history-box/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/history-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/history-box/index.js";define("bus-miniprogram/pages/city/components/history-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils");Component({properties:{historyCount:{type:Number,value:6},historyList:{type:Object,observer:function(t,i){t&&t.length&&JSON.stringify(i)!==JSON.stringify(t)&&this.setData({_historyList:t.slice(0,this.data.historyCount||6)})}},isLoading:Boolean},data:{_historyList:(0,t.initHistoryList)()},methods:{onSelect:function(t){this.triggerEvent("onSelect",t.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/history-box/index.js'});require("bus-miniprogram/pages/city/components/history-box/index.js");$gwx72_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_32 || [];
function gz$gwx72_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'_hotList']],[[6],[[7],[3,'_hotList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_32=true;
var x=['./bus-miniprogram/pages/city/components/hot-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_32_1()
var o8L=_v()
_(r,o8L)
if(_oz(z,0,e,s,gg)){o8L.wxVkey=1
}
o8L.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/hot-box/index.wxml'] = [$gwx72_XC_32, './bus-miniprogram/pages/city/components/hot-box/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/hot-box/index.wxml'] = $gwx72_XC_32( './bus-miniprogram/pages/city/components/hot-box/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/hot-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/hot-box/index.js";define("bus-miniprogram/pages/city/components/hot-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils");Component({properties:{hotCount:{type:Number,value:15},hotList:{type:Object,observer:function(t,e){t&&t.length&&JSON.stringify(e)!==JSON.stringify(t)&&this.setData({_hotList:t.slice(0,this.data.hotCount||15)})}},isLoading:{type:Boolean,value:!0}},data:{_hotList:(0,t.initHotList)()},methods:{onSelect:function(t){this.triggerEvent("onSelect",t.currentTarget.dataset)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/hot-box/index.js'});require("bus-miniprogram/pages/city/components/hot-box/index.js");$gwx72_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_33 || [];
function gz$gwx72_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'location-box-container'])
Z([3,'onRefresh'])
Z([3,'refresh'])
Z([a,[3,'refresh-icon '],[[2,'?:'],[[7],[3,'clickLoading']],[1,'active'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/5340d0ac7e4d2d78b196454e48fb4454757.png'])
Z([3,'onSelect'])
Z([3,'location-box-content'])
Z([[9],[[8],'cityName',[[2,'||'],[[2,'&&'],[[7],[3,'currentCity']],[[6],[[7],[3,'currentCity']],[3,'name']]],[1,'']]],[[8],'cityCode',[[2,'||'],[[2,'&&'],[[7],[3,'currentCity']],[[6],[[7],[3,'currentCity']],[3,'code']]],[1,'']]]])
Z([[7],[3,'isFail']])
Z([3,'1'])
Z([3,'content-icon'])
Z([3,'https://p0.meituan.net/travelcube/759ad719d3e1bc9b5488cc09a540c438949.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_33=true;
var x=['./bus-miniprogram/pages/city/components/location-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_33_1()
var a0L=_n('view')
_rz(z,a0L,'class',0,e,s,gg)
var tAM=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var eBM=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(tAM,eBM)
_(a0L,tAM)
var bCM=_mz(z,'view',['catchtap',5,'class',1,'data-city',2,'data-fail',3,'data-type',4],[],e,s,gg)
var oDM=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(bCM,oDM)
_(a0L,bCM)
_(r,a0L)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/location-box/index.wxml'] = [$gwx72_XC_33, './bus-miniprogram/pages/city/components/location-box/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/location-box/index.wxml'] = $gwx72_XC_33( './bus-miniprogram/pages/city/components/location-box/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/location-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/location-box/index.js";define("bus-miniprogram/pages/city/components/location-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{currentCity:Object,isLoading:Boolean,isFail:{type:Boolean,value:!1,observer:function(){this.data.isFail&&e.default.trafficModuleView("b_traffic_l2ottlvp_mv")}}},data:{clickLoading:!1},methods:{onSelect:function(e){this.triggerEvent("onSelect",e.currentTarget.dataset)},onRefresh:function(){var e=this;this.setData({clickLoading:!0}),setTimeout((function(){e.setData({clickLoading:!1})}),600),this.triggerEvent("onLocationRefresh")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/location-box/index.js'});require("bus-miniprogram/pages/city/components/location-box/index.js");$gwx72_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_34 || [];
function gz$gwx72_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isMMP']])
Z([3,'handleTouch'])
Z([3,'city-container'])
Z([3,'getSearchResult'])
Z([3,'getSearchStatus'])
Z([3,'search'])
Z(z[5])
Z([a,[3,'top: '],[[7],[3,'navigationHeight']],[3,'px;']])
Z([[6],[[7],[3,'status']],[3,'isActive']])
Z([3,'true'])
Z([a,[3,'height: calc(100vh - 48px - '],z[7][2],[3,'px);']])
Z([3,'onSelect'])
Z([3,'refresh'])
Z([3,'suggest'])
Z([[7],[3,'clickCityFrom']])
Z([[7],[3,'inputValue']])
Z([[7],[3,'status']])
Z([[7],[3,'suggestData']])
Z([[2,'!'],[[6],[[7],[3,'status']],[3,'isActive']]])
Z([3,'city-list'])
Z([[2,'?:'],[[7],[3,'isMMP']],[[12],[[6],[[7],[3,'slide']],[3,'view']],[[5]]],[[7],[3,'toView']]])
Z(z[9])
Z([a,z[10][1],z[7][2],z[10][3]])
Z([3,'inner'])
Z(z[14])
Z([3,'onLocationRefresh'])
Z(z[11])
Z([3,'location'])
Z([[7],[3,'currentCity']])
Z([3,'word_location'])
Z([[7],[3,'isLocationFail']])
Z([[7],[3,'isLocationLoading']])
Z([[2,'&&'],[[7],[3,'historyList']],[[6],[[7],[3,'historyList']],[3,'length']]])
Z(z[11])
Z([3,'history'])
Z([[7],[3,'historyCount']])
Z([[7],[3,'historyList']])
Z([3,'word_history'])
Z([[7],[3,'isHistoryLoading']])
Z([[2,'&&'],[[7],[3,'hotList']],[[6],[[7],[3,'hotList']],[3,'length']]])
Z(z[11])
Z([3,'hot'])
Z([[7],[3,'hotCount']])
Z([[7],[3,'hotList']])
Z([3,'word_hot'])
Z([[7],[3,'isCitiesLoading']])
Z([[2,'&&'],[[7],[3,'isMMP']],[[2,'!'],[[7],[3,'isCitiesFail']]]])
Z([[7],[3,'allList']])
Z([3,'index'])
Z([3,'city'])
Z([[6],[[7],[3,'item']],[3,'cityList']])
Z(z[48])
Z([3,'onSelectAll'])
Z([[2,'?:'],[[7],[3,'isCitiesLoading']],[1,'skeleton-item'],[1,'item']])
Z([[9],[[8],'cityName',[[6],[[7],[3,'city']],[3,'cityName']]],[[8],'cityCode',[[6],[[7],[3,'city']],[3,'cityCode']]]])
Z(z[45])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isMMP']]],[[2,'!'],[[7],[3,'isCitiesFail']]]])
Z([3,'item'])
Z(z[47])
Z(z[48])
Z([3,'clickAllCityItem'])
Z([[7],[3,'item']])
Z(z[45])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isMMP']],[[2,'!'],[[6],[[7],[3,'status']],[3,'isActive']]]],[[2,'!'],[[7],[3,'isCitiesFail']]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'allList']],[[6],[[7],[3,'allList']],[3,'length']]],[[2,'!=='],[[6],[[6],[[7],[3,'allList']],[1,0]],[3,'initial']],[1,' ']]])
Z([[6],[[7],[3,'slide']],[3,'letterTap']])
Z([[6],[[7],[3,'slide']],[3,'touchend']])
Z([[6],[[7],[3,'slide']],[3,'touchmove']])
Z([3,'letter-content'])
Z(z[14])
Z([3,'letter-pair'])
Z([3,'letter-icon'])
Z(z[29])
Z([3,'https://p0.meituan.net/travelcube/96b769efd02ce400e2ca845a18212f2b589.png'])
Z([3,'letter-big-bubble'])
Z([3,'https://p0.meituan.net/travelcube/8d55a3a6c30d695ab00e3acbdcc97dcc2704.png'])
Z([3,'letter-big-icon'])
Z([3,'https://p0.meituan.net/travelcube/4aed89f7ed83478557709d242aae54a31584.png'])
Z(z[32])
Z(z[70])
Z(z[71])
Z(z[37])
Z([3,'https://p0.meituan.net/travelcube/1761805a7e06d734ce45a159ecf25a02519.png'])
Z(z[74])
Z(z[75])
Z(z[76])
Z([3,'https://p1.meituan.net/travelcube/fb2b9a8a7795569da3b9cf29dda4f3c71492.png'])
Z(z[39])
Z(z[70])
Z(z[71])
Z(z[44])
Z([3,'https://p0.meituan.net/travelcube/6588ea375d5be2a3d8d569edf5f2c727607.png'])
Z(z[74])
Z(z[75])
Z(z[76])
Z([3,'https://p0.meituan.net/travelcube/ad5d32cebd7faad9c0a5197b966731e31394.png'])
Z(z[47])
Z([3,'id'])
Z(z[74])
Z(z[75])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isMMP']]],[[2,'!'],[[6],[[7],[3,'status']],[3,'isActive']]]],[[2,'!'],[[7],[3,'isCitiesFail']]]],[[7],[3,'hotList']]],[[6],[[7],[3,'hotList']],[3,'length']]])
Z(z[68])
Z(z[14])
Z([3,'clickLetter'])
Z(z[70])
Z(z[29])
Z(z[71])
Z(z[29])
Z(z[73])
Z(z[32])
Z(z[103])
Z(z[70])
Z(z[37])
Z(z[71])
Z(z[37])
Z(z[82])
Z(z[39])
Z(z[103])
Z(z[70])
Z(z[44])
Z(z[71])
Z(z[44])
Z(z[91])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_34=true;
var x=['./bus-miniprogram/pages/city/components/main/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_34_1()
var oFM=_v()
_(r,oFM)
if(_oz(z,0,e,s,gg)){oFM.wxVkey=1
}
var fGM=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var oLM=_mz(z,'search-box',['bind:getSearchResult',3,'bind:getSearchStatus',1,'class',2,'id',3,'style',4],[],e,s,gg)
_(fGM,oLM)
var cHM=_v()
_(fGM,cHM)
if(_oz(z,8,e,s,gg)){cHM.wxVkey=1
var lMM=_mz(z,'scroll-view',['scrollY',9,'style',1],[],e,s,gg)
var aNM=_mz(z,'suggest',['bind:onSelect',11,'bind:refresh',1,'class',2,'clickCityFrom',3,'inputValue',4,'status',5,'suggestData',6],[],e,s,gg)
_(lMM,aNM)
_(cHM,lMM)
}
var hIM=_v()
_(fGM,hIM)
if(_oz(z,18,e,s,gg)){hIM.wxVkey=1
var tOM=_mz(z,'scroll-view',['class',19,'scrollIntoView',1,'scrollY',2,'style',3],[],e,s,gg)
var ePM=_n('view')
_rz(z,ePM,'class',23,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,24,e,s,gg)){bQM.wxVkey=1
var cVM=_mz(z,'location-box',['bind:onLocationRefresh',25,'bind:onSelect',1,'class',2,'currentCity',3,'id',4,'isFail',5,'isLoading',6],[],e,s,gg)
_(bQM,cVM)
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,32,e,s,gg)){oRM.wxVkey=1
var hWM=_mz(z,'history-box',['bind:onSelect',33,'class',1,'historyCount',2,'historyList',3,'id',4,'isLoading',5],[],e,s,gg)
_(oRM,hWM)
}
var xSM=_v()
_(ePM,xSM)
if(_oz(z,39,e,s,gg)){xSM.wxVkey=1
var oXM=_mz(z,'hot-box',['bind:onSelect',40,'class',1,'hotCount',2,'hotList',3,'id',4,'isLoading',5],[],e,s,gg)
_(xSM,oXM)
}
var oTM=_v()
_(ePM,oTM)
if(_oz(z,46,e,s,gg)){oTM.wxVkey=1
var cYM=_v()
_(oTM,cYM)
var oZM=function(a2M,l1M,t3M,gg){
var b5M=_v()
_(t3M,b5M)
var o6M=function(o8M,x7M,f9M,gg){
var hAN=_mz(z,'view',['catchtap',52,'class',1,'data-city',2],[],o8M,x7M,gg)
var oBN=_v()
_(hAN,oBN)
if(_oz(z,55,o8M,x7M,gg)){oBN.wxVkey=1
}
oBN.wxXCkey=1
_(f9M,hAN)
return f9M
}
b5M.wxXCkey=2
_2z(z,50,o6M,a2M,l1M,gg,b5M,'city','index','index')
return t3M
}
cYM.wxXCkey=2
_2z(z,47,oZM,e,s,gg,cYM,'item','index','index')
}
var fUM=_v()
_(ePM,fUM)
if(_oz(z,56,e,s,gg)){fUM.wxVkey=1
var cCN=_v()
_(fUM,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_mz(z,'city-item-wx-dynamic',['bind:clickAllCityItem',60,'cityItem',1,'isCitiesLoading',2],[],aFN,lEN,gg)
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=4
_2z(z,58,oDN,e,s,gg,cCN,'item','index','index')
}
bQM.wxXCkey=1
bQM.wxXCkey=3
oRM.wxXCkey=1
oRM.wxXCkey=3
xSM.wxXCkey=1
xSM.wxXCkey=3
oTM.wxXCkey=1
fUM.wxXCkey=1
fUM.wxXCkey=3
_(tOM,ePM)
_(hIM,tOM)
}
var oJM=_v()
_(fGM,oJM)
if(_oz(z,63,e,s,gg)){oJM.wxVkey=1
var oJN=_v()
_(oJM,oJN)
if(_oz(z,64,e,s,gg)){oJN.wxVkey=1
var xKN=_mz(z,'view',['bindtap',65,'catch:touchend',1,'catch:touchmove',2,'class',3],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,69,e,s,gg)){oLN.wxVkey=1
var hON=_n('view')
_rz(z,hON,'class',70,e,s,gg)
var oPN=_mz(z,'image',['class',71,'data-word',1,'src',2],[],e,s,gg)
_(hON,oPN)
var cQN=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(hON,cQN)
var oRN=_mz(z,'image',['class',76,'src',1],[],e,s,gg)
_(hON,oRN)
_(oLN,hON)
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,78,e,s,gg)){fMN.wxVkey=1
var lSN=_n('view')
_rz(z,lSN,'class',79,e,s,gg)
var aTN=_mz(z,'image',['class',80,'data-word',1,'src',2],[],e,s,gg)
_(lSN,aTN)
var tUN=_mz(z,'image',['class',83,'src',1],[],e,s,gg)
_(lSN,tUN)
var eVN=_mz(z,'image',['class',85,'src',1],[],e,s,gg)
_(lSN,eVN)
_(fMN,lSN)
}
var cNN=_v()
_(xKN,cNN)
if(_oz(z,87,e,s,gg)){cNN.wxVkey=1
var bWN=_n('view')
_rz(z,bWN,'class',88,e,s,gg)
var oXN=_mz(z,'image',['class',89,'data-word',1,'src',2],[],e,s,gg)
_(bWN,oXN)
var xYN=_mz(z,'image',['class',92,'src',1],[],e,s,gg)
_(bWN,xYN)
var oZN=_mz(z,'image',['class',94,'src',1],[],e,s,gg)
_(bWN,oZN)
_(cNN,bWN)
}
var f1N=_v()
_(xKN,f1N)
var c2N=function(o4N,h3N,c5N,gg){
var l7N=_mz(z,'image',['class',98,'src',1],[],o4N,h3N,gg)
_(c5N,l7N)
return c5N
}
f1N.wxXCkey=4
_2z(z,96,c2N,e,s,gg,f1N,'item','index','id')
oLN.wxXCkey=1
oLN.wxXCkey=3
fMN.wxXCkey=1
fMN.wxXCkey=3
cNN.wxXCkey=1
cNN.wxXCkey=3
_(oJN,xKN)
}
oJN.wxXCkey=1
oJN.wxXCkey=3
}
var cKM=_v()
_(fGM,cKM)
if(_oz(z,100,e,s,gg)){cKM.wxVkey=1
var a8N=_n('view')
_rz(z,a8N,'class',101,e,s,gg)
var t9N=_v()
_(a8N,t9N)
if(_oz(z,102,e,s,gg)){t9N.wxVkey=1
var oBO=_mz(z,'view',['bindtap',103,'class',1,'data-word',2],[],e,s,gg)
var xCO=_mz(z,'image',['class',106,'data-word',1,'src',2],[],e,s,gg)
_(oBO,xCO)
_(t9N,oBO)
}
var e0N=_v()
_(a8N,e0N)
if(_oz(z,109,e,s,gg)){e0N.wxVkey=1
var oDO=_mz(z,'view',['bindtap',110,'class',1,'data-word',2],[],e,s,gg)
var fEO=_mz(z,'image',['class',113,'data-word',1,'src',2],[],e,s,gg)
_(oDO,fEO)
_(e0N,oDO)
}
var bAO=_v()
_(a8N,bAO)
if(_oz(z,116,e,s,gg)){bAO.wxVkey=1
var cFO=_mz(z,'view',['bindtap',117,'class',1,'data-word',2],[],e,s,gg)
var hGO=_mz(z,'image',['class',120,'data-word',1,'src',2],[],e,s,gg)
_(cFO,hGO)
_(bAO,cFO)
}
t9N.wxXCkey=1
t9N.wxXCkey=3
e0N.wxXCkey=1
e0N.wxXCkey=3
bAO.wxXCkey=1
bAO.wxXCkey=3
_(cKM,a8N)
}
cHM.wxXCkey=1
cHM.wxXCkey=3
hIM.wxXCkey=1
hIM.wxXCkey=3
oJM.wxXCkey=1
oJM.wxXCkey=3
cKM.wxXCkey=1
cKM.wxXCkey=3
_(r,fGM)
oFM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/main/index.wxml'] = [$gwx72_XC_34, './bus-miniprogram/pages/city/components/main/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/main/index.wxml'] = $gwx72_XC_34( './bus-miniprogram/pages/city/components/main/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/main/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/main/index.js";define("bus-miniprogram/pages/city/components/main/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,i=require("../../../../../@babel/runtime/helpers/defineProperty"),a=require("../../../../../@babel/runtime/helpers/objectSpread2"),s=require("../../../../utils/tools"),n=e(require("../../../../config/business")),o=t(require("../../../../common/lx")),r=t(require("../.././city-api")),c=t(require("../../../../config/env")),u=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{historyCount:{type:Number,value:6},hotCount:{type:Number,value:15},clickCityFrom:{type:Number,value:1},currentCity:{type:Object},historyList:{type:Object,observer:function(t,e){this.data.isHistoryLoading&&this.setData({isHistoryLoading:!1}),t&&t.length&&JSON.stringify(e)!==JSON.stringify(t)&&this.filterHotList(this.data.hotList)}},hotList:{type:Object,observer:function(t,e){t&&t.length&&JSON.stringify(e)!==JSON.stringify(t)&&this.filterHotList(t),this.data.allList&&this.data.allList.length&&this.getWordList()}},allList:{type:Object,observer:function(){this.data.allList&&this.data.allList.length?this.getWordList():this.setData({wordList:[]})}},isLocationLoading:Boolean,isLocationFail:Boolean,isCitiesLoading:Boolean,isCitiesFail:Boolean},data:{navigationHeight:(0,s.getNavigationHeight)().navigationHeight,status:{isActive:!1,noResult:!1,sepcialChar:!1,noNetwork:!1,isLoading:!1},inputValue:"",suggestData:{},toView:"",wordList:[],isHistoryLoading:!0,movingWord:"",itemLen:0,top:0,itemHeight:16,isMMP:c.default.context.isMMP},methods:{filterHotList:function(t){var e=this;if(t&&t.length){var i=this.data.currentCity&&this.data.currentCity.name||"",a=Array.isArray(this.data.historyList)?this.data.historyList:[],s=t.filter((function(t){var s=t&&t.cityName===i&&e.data.clickCityFrom,n=a.reduce((function(e,i){return e||t&&t.cityName===i.displayName}),!1);return!s&&!n}));this.setData({hotList:s})}},getWordList:function(){var t=this,e=this.data,i=e.clickCityFrom,a=e.historyList,s=e.hotList,n=e.allList,o=[];i&&o.push("word_location"),a&&a.length>0&&o.push("word_history"),s&&s.length>0&&o.push("word_hot"),n.forEach((function(t){o.push("word_".concat(t.initial))})),this.setData({wordList:o});var r=this.createSelectorQuery();r.select(".letter-content").boundingClientRect(),r.exec((function(e){e&&e[0]&&t.setData({itemLen:o.length,top:e[0].top||0,itemHeight:16})}))},getSearchResult:function(t){var e=t.detail,i=e.inputValue,a=e.status;this.setData({inputValue:i}),this.getSuggest(i,a)},getSuggest:function(t,e){var s=this;if(t){var o=u.getStorageSync(n.SEARCH_FROM)[0],c=this.data.clickCityFrom?{keyword:t,sugType:1}:{keyword:t,sugType:2,depCityName:o&&o.city&&o.city.cityName||"",depCityCode:o&&o.city&&o.city.cityCode||"",depStationName:o&&o.station&&o.station.stationName||"",depStationCode:o&&o.station&&o.station.stationCode||""};this.timer=setTimeout((function(){u.showToast({title:"",icon:"loading"})}),500),this.setData({status:a(a({},e),{},{isLoading:!0})}),r.default.suggest(c).then((function(t){clearTimeout(s.timer),u.hideToast(),s.setData({status:a(a({},s.data.status),{},{noResult:!1,noNetwork:!1,isLoading:!1}),suggestData:t}),t.fullMatchSuggestCities.length||t.partialMatchSuggestCities.length||s.setData(i({},"status.noResult",!0))})).catch((function(){clearTimeout(s.timer),u.hideToast(),s.setData({status:a(a({},s.data.status),{},{noResult:!1,noNetwork:!0,isLoading:!1})})}))}else this.setData({status:a(a({},e),{},{noResult:!1,noNetwork:!1,isLoading:!1}),suggestData:{}})},navigateBack:function(){u.navigateBack()},onSelectAll:function(t){var e=t.currentTarget.dataset,i=e.city,a=e.station;this.getEventChannel(i,a);var s={name:i&&i.cityName||""};o.default.trafficModuleClick("b_traffic_sr69y8v5_mc",s)},onSelect:function(t){var e=t.detail,i=e.city,a=e.station,s=e.type,n=e.fail;if(this.getEventChannel(i,a),s){var r={name:a&&a.stationName||i&&i.cityName||""};switch(Number(s)){case 1:n?o.default.trafficModuleClick("b_traffic_7i0peazz_mc"):o.default.trafficModuleClick("b_traffic_l1vvlycy_mc");break;case 2:o.default.trafficModuleClick("b_traffic_l2ottlvp_mc",r);break;case 3:o.default.trafficModuleClick("b_traffic_mhg8qs6t_mc",r)}}},getEventChannel:function(t,e){var i={city:{cityName:t&&t.cityName||"",cityCode:t&&t.cityCode||""},station:{stationName:e&&e.stationName||"",stationCode:e&&e.stationCode||""},displayName:e&&e.stationName||t&&t.cityName||""};this.setHistoryList(i),this.triggerEvent("getEventChannel",i),u.navigateBack()},setHistoryList:function(t){var e=this.data.clickCityFrom?n.SEARCH_FROM:n.SEARCH_TO,i=u.getStorageSync(e)||[];(i=i.filter((function(e){return e.displayName!==t.displayName}))).unshift(t),i=i.slice(0,this.data.historyCount||n.default),u.setStorageSync(e,i)},refresh:function(){this.getSuggest(this.data.inputValue,this.data.status)},handleTouch:function(){},onLocationRefresh:function(){this.triggerEvent("onLocationRefresh")},getMovingWord:function(t){this.setData({toView:t})},clickLetter:function(t){var e=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.word||"word_location";this.setData({toView:e})},clickAllCityItem:function(t){var e=t.detail;this.getEventChannel(e,"");var i={name:e&&e.cityName||""};o.default.trafficModuleClick("b_traffic_sr69y8v5_mc",i)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/main/index.js'});require("bus-miniprogram/pages/city/components/main/index.js");$gwx72_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_35 || [];
function gz$gwx72_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-box-container'])
Z([3,'search-bar'])
Z([3,'search-icon'])
Z([3,'https://p0.meituan.net/travelcube/d11e07a3216a51da70429578f40c7de1824.png'])
Z([[6],[[7],[3,'status']],[3,'isActive']])
Z([3,'onSearchClear'])
Z([3,'clear-icon'])
Z([3,'https://p0.meituan.net/travelcube/36bfd11471c908e912af82df55801e80890.png'])
Z([[7],[3,'isFocus']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_35=true;
var x=['./bus-miniprogram/pages/city/components/search-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_35_1()
var cIO=_n('view')
_rz(z,cIO,'class',0,e,s,gg)
var lKO=_n('view')
_rz(z,lKO,'class',1,e,s,gg)
var tMO=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(lKO,tMO)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,4,e,s,gg)){aLO.wxVkey=1
var eNO=_mz(z,'image',['bind:touchstart',5,'class',1,'src',2],[],e,s,gg)
_(aLO,eNO)
}
aLO.wxXCkey=1
aLO.wxXCkey=3
_(cIO,lKO)
var oJO=_v()
_(cIO,oJO)
if(_oz(z,8,e,s,gg)){oJO.wxVkey=1
}
oJO.wxXCkey=1
_(r,cIO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/search-box/index.wxml'] = [$gwx72_XC_35, './bus-miniprogram/pages/city/components/search-box/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/search-box/index.wxml'] = $gwx72_XC_35( './bus-miniprogram/pages/city/components/search-box/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/search-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/search-box/index.js";define("bus-miniprogram/pages/city/components/search-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../../../common/lx"));Component({data:{searchInput:"",status:{isActive:!1,noResult:!1,sepcialChar:!1,noNetwork:!1},isClear:!1,isFocus:!1},methods:{onSearchInput:function(t){var a=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){var s=t.detail.value,i=/^[^\u4e00-\u9fa5a-zA-Z].*/.test(s),r=Boolean(s),u=e(e({},a.data.status),{},{isActive:r,sepcialChar:i,noNetwork:!1});a.setData({searchInput:s,status:u});var c=s.replace(/[^\u4e00-\u9fa5a-zA-Z]/g,"");a.triggerEvent("getSearchResult",{inputValue:c,status:u})}),200)},onSearchFocus:function(){a.default.trafficModuleClick("b_traffic_h298smzb_mc"),this.setData({isFocus:!0})},onSearchBlur:function(){var t=this;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){t.data.isClear?t.setData({isFocus:!0,isClear:!1}):t.setData({isFocus:!1,isClear:!1})}),100)},onSearchClear:function(){var t=e(e({},this.data.status),{},{isActive:!1});this.setData({searchInput:"",status:t,isFocus:!0,isClear:!0}),this.triggerEvent("getSearchResult",{inputValue:"",status:t})},onSearchCancel:function(){this.setData({isFocus:!1})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/search-box/index.js'});require("bus-miniprogram/pages/city/components/search-box/index.js");$gwx72_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_36 || [];
function gz$gwx72_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'suggest-container'])
Z([[6],[[7],[3,'status']],[3,'noNetwork']])
Z([3,'status-img'])
Z([3,'https://p0.meituan.net/travelcube/643c9f8f964de3f735dd8bd0ef0d5c5b121783.png'])
Z([[6],[[7],[3,'status']],[3,'sepcialChar']])
Z(z[2])
Z([3,'https://p0.meituan.net/travelcube/93c1d2c0269ecdec3cb05444aeac3495127179.png'])
Z([[6],[[7],[3,'status']],[3,'noResult']])
Z([3,'onSelect'])
Z([3,'content-city-last'])
Z([[9],[[8],'cityName',[[7],[3,'inputValue']]],[[8],'cityCode',[1,'']]])
Z([[7],[3,'inputValue']])
Z([3,'index'])
Z([3,'city'])
Z([[7],[3,'exactList']])
Z(z[12])
Z([3,'content'])
Z(z[8])
Z([[2,'?:'],[[6],[[7],[3,'city']],[3,'isCityLast']],[1,'content-city-last'],[1,'content-city']])
Z([[7],[3,'city']])
Z([[7],[3,'index']])
Z([[6],[[6],[[7],[3,'city']],[3,'suggestStations']],[3,'length']])
Z([3,'0'])
Z([3,'4'])
Z([[6],[[7],[3,'city']],[3,'cityHighLightInfos']])
Z([[6],[[7],[3,'city']],[3,'cityName']])
Z([3,'sub'])
Z([3,'station'])
Z([[6],[[7],[3,'city']],[3,'suggestStations']])
Z(z[26])
Z([[2,'!'],[[6],[[7],[3,'station']],[3,'isHidden']]])
Z(z[8])
Z([[2,'?:'],[[6],[[7],[3,'station']],[3,'isStationLast']],[1,'content-stations-last'],[1,'content-stations']])
Z(z[19])
Z(z[20])
Z(z[21])
Z([[7],[3,'station']])
Z([[2,'+'],[[7],[3,'sub']],[1,1]])
Z(z[23])
Z([[6],[[7],[3,'station']],[3,'stationHighLightInfos']])
Z([[6],[[7],[3,'station']],[3,'stationName']])
Z([[6],[[7],[3,'city']],[3,'hasExpand']])
Z([3,'onExactExpand'])
Z([3,'others-tag'])
Z(z[20])
Z([a,[3,'others-icon '],[[2,'?:'],[[6],[[7],[3,'city']],[3,'isExpand']],[1,'arrow-rotated'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/9eada1790bc31d839e6a93d70343d557519.png'])
Z([[2,'&&'],[[7],[3,'partialList']],[[6],[[7],[3,'partialList']],[3,'length']]])
Z(z[16])
Z(z[12])
Z([3,'item'])
Z([[7],[3,'partialList']])
Z(z[12])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,10]],[[7],[3,'isPartialExpand']]])
Z(z[8])
Z([3,'content-box'])
Z([[6],[[7],[3,'item']],[3,'city']])
Z(z[20])
Z([[6],[[7],[3,'partialList']],[3,'length']])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isCity']],[1,null],[[6],[[7],[3,'item']],[3,'station']]])
Z([3,'5'])
Z([[6],[[7],[3,'item']],[3,'highlightInfo']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[7],[3,'hasPartialExpand']])
Z([3,'onPartialExpand'])
Z([3,'paritial-others'])
Z([a,z[45][1],[[2,'?:'],[[7],[3,'isPartialExpand']],[1,'arrow-rotated'],[1,'']]])
Z(z[46])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_36=true;
var x=['./bus-miniprogram/pages/city/components/suggest/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_36_1()
var oPO=_n('view')
_rz(z,oPO,'class',0,e,s,gg)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,1,e,s,gg)){xQO.wxVkey=1
var oRO=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(xQO,oRO)
}
else if(_oz(z,4,e,s,gg)){xQO.wxVkey=2
var fSO=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xQO,fSO)
}
else if(_oz(z,7,e,s,gg)){xQO.wxVkey=3
var cTO=_mz(z,'view',['catchtap',8,'class',1,'data-city',2],[],e,s,gg)
var hUO=_n('highlight-name')
_rz(z,hUO,'name',11,e,s,gg)
_(cTO,hUO)
_(xQO,cTO)
}
else{xQO.wxVkey=4
var oVO=_n('view')
var oXO=_v()
_(oVO,oXO)
var lYO=function(t1O,aZO,e2O,gg){
var o4O=_n('view')
_rz(z,o4O,'class',16,t1O,aZO,gg)
var o6O=_mz(z,'view',['catchtap',17,'class',1,'data-city',2,'data-index',3,'data-num',4,'data-sub',5,'data-type',6],[],t1O,aZO,gg)
var f7O=_mz(z,'highlight-name',['highlightInfo',24,'name',1],[],t1O,aZO,gg)
_(o6O,f7O)
_(o4O,o6O)
var c8O=_v()
_(o4O,c8O)
var h9O=function(cAP,o0O,oBP,gg){
var aDP=_v()
_(oBP,aDP)
if(_oz(z,30,cAP,o0O,gg)){aDP.wxVkey=1
var tEP=_mz(z,'view',['catchtap',31,'class',1,'data-city',2,'data-index',3,'data-num',4,'data-station',5,'data-sub',6,'data-type',7],[],cAP,o0O,gg)
var eFP=_mz(z,'highlight-name',['highlightInfo',39,'name',1],[],cAP,o0O,gg)
_(tEP,eFP)
_(aDP,tEP)
}
aDP.wxXCkey=1
aDP.wxXCkey=3
return oBP
}
c8O.wxXCkey=4
_2z(z,28,h9O,t1O,aZO,gg,c8O,'station','sub','sub')
var x5O=_v()
_(o4O,x5O)
if(_oz(z,41,t1O,aZO,gg)){x5O.wxVkey=1
var bGP=_mz(z,'view',['catchtap',42,'class',1,'data-id',2],[],t1O,aZO,gg)
var oHP=_mz(z,'image',['class',45,'src',1],[],t1O,aZO,gg)
_(bGP,oHP)
_(x5O,bGP)
}
x5O.wxXCkey=1
x5O.wxXCkey=3
_(e2O,o4O)
return e2O
}
oXO.wxXCkey=4
_2z(z,14,lYO,e,s,gg,oXO,'city','index','index')
var cWO=_v()
_(oVO,cWO)
if(_oz(z,47,e,s,gg)){cWO.wxVkey=1
var xIP=_n('view')
_rz(z,xIP,'class',48,e,s,gg)
var fKP=_v()
_(xIP,fKP)
var cLP=function(oNP,hMP,cOP,gg){
var lQP=_v()
_(cOP,lQP)
if(_oz(z,53,oNP,hMP,gg)){lQP.wxVkey=1
var aRP=_mz(z,'view',['catchtap',54,'class',1,'data-city',2,'data-index',3,'data-num',4,'data-station',5,'data-type',6],[],oNP,hMP,gg)
var tSP=_mz(z,'highlight-name',['highlightInfo',61,'name',1],[],oNP,hMP,gg)
_(aRP,tSP)
_(lQP,aRP)
}
lQP.wxXCkey=1
lQP.wxXCkey=3
return cOP
}
fKP.wxXCkey=4
_2z(z,51,cLP,e,s,gg,fKP,'item','index','index')
var oJP=_v()
_(xIP,oJP)
if(_oz(z,63,e,s,gg)){oJP.wxVkey=1
var eTP=_mz(z,'view',['catchtap',64,'class',1],[],e,s,gg)
var bUP=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(eTP,bUP)
_(oJP,eTP)
}
oJP.wxXCkey=1
oJP.wxXCkey=3
_(cWO,xIP)
}
cWO.wxXCkey=1
cWO.wxXCkey=3
_(xQO,oVO)
}
xQO.wxXCkey=1
xQO.wxXCkey=3
xQO.wxXCkey=3
xQO.wxXCkey=3
xQO.wxXCkey=3
_(r,oPO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/components/suggest/index.wxml'] = [$gwx72_XC_36, './bus-miniprogram/pages/city/components/suggest/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/components/suggest/index.wxml'] = $gwx72_XC_36( './bus-miniprogram/pages/city/components/suggest/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/components/suggest/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/components/suggest/index.js";define("bus-miniprogram/pages/city/components/suggest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/defineProperty"),e=t(require("../../../../common/lx"));Component({properties:{suggestData:{type:Object,observer:function(){this.getExactList(),this.getPartialList(),this.data.exactList.length||this.data.partialList.length||this.data.status.isLoading?(this.setData(i({},"status.noResult",!1)),this.data.status.isLoading||e.default.trafficModuleView("b_traffic_pdvvusil_mv",{keyword:this.data.inputValue})):this.setData(i({},"status.noResult",!0))}},status:{type:Object,value:{isActive:!1,noResult:!1,sepcialChar:!1,noNetwork:!1,isLoading:!0},observer:function(t){t.noResult&&e.default.trafficModuleView("b_traffic_xictni70_mv",{keyword:this.data.inputValue})}},clickCityFrom:Number,inputValue:String},data:{exactList:[],partialList:[],hasPartialExpand:!0,isPartialExpand:!1},methods:{getExactList:function(){var t=this,i=this.properties.suggestData&&this.properties.suggestData.fullMatchSuggestCities||[],s=i.map((function(s,n){var r=!1,u=s.suggestStations.length,c=[];return 0===u||1===u&&0===n&&!s.suggestStations[0].nameMatch?r=!0:c=s.suggestStations.map((function(t,i){return a(a({},t),{},{stationAdminText:t.stationAdminText||"",isStationLast:i===u-1,isHidden:!1})})),e.default.trafficModuleView("b_traffic_6k9324tn_mv",{index:n,num:i.length,type:t.data.clickCityFrom?"start":"end"}),a(a({},s),{},{cityAdminText:s.cityAdminText||"",suggestStations:c,isCityLast:r,hasExpand:u>3,len:u,isExpand:!0})}));this.setData({exactList:s})},onExactExpand:function(t){var e=t.currentTarget.dataset.id,s=this.data.exactList[e],n="exactList[".concat(e,"]"),r=[];s.isExpand?(r=s.suggestStations.map((function(t,i){return a(a({},t),{},{isHidden:i>2})})),this.setData(i({},n,a(a({},s),{},{suggestStations:r,isExpand:!1})))):(r=s.suggestStations.map((function(t){return a(a({},t),{},{isHidden:!1})})),this.setData(i({},n,a(a({},s),{},{suggestStations:r,isExpand:!0}))))},getPartialList:function(){var t=this,a=this.properties.suggestData&&this.properties.suggestData.partialMatchSuggestCities||[],i=[];a.forEach((function(t){t.nameMatch&&i.push({isCity:!0,city:t,name:t.cityName,highlightInfo:t.cityHighLightInfos,adminText:t.cityAdminText}),t.suggestStations.forEach((function(a){a.nameMatch&&i.push({isCity:!1,city:t,station:a,name:a.stationName,highlightInfo:a.stationHighLightInfos,adminText:a.stationAdminText})}))})),i.forEach((function(a,s){e.default.trafficModuleView("b_traffic_hr3bfzbk_mv",{index:s,num:i.length,type:t.data.clickCityFrom?"start":"end"})})),this.setData({partialList:i,hasPartialExpand:i.length>10})},onPartialExpand:function(){this.data.isPartialExpand?this.setData({isPartialExpand:!1}):this.setData({isPartialExpand:!0})},onSelect:function(t){var a=t.currentTarget.dataset,i=a.city,s=a.station,n=a.type,r=a.index,u=a.sub,c=a.num;if(this.triggerEvent("onSelect",t.currentTarget.dataset),n)switch(Number(n)){case 4:e.default.trafficModuleClick("b_traffic_6k9324tn_mc",{index:r,sub_index:u,name:s&&s.stationName||i&&i.cityName||"",num:c,type:this.data.clickCityFrom?"start":"end"});break;case 5:e.default.trafficModuleClick("b_traffic_hr3bfzbk_mc",{index:r,sub_index:r,name:s&&s.stationName||i&&i.cityName||"",num:c,type:this.data.clickCityFrom?"start":"end"})}},refresh:function(){this.triggerEvent("refresh")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/city/components/suggest/index.js'});require("bus-miniprogram/pages/city/components/suggest/index.js");$gwx72_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_37 || [];
function gz$gwx72_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-container'])
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
Z([[7],[3,'allList']])
Z([3,'getEventChannel'])
Z([3,'onLocationRefresh'])
Z([[7],[3,'clickCityFrom']])
Z([[7],[3,'currentCity']])
Z([[7],[3,'historyCount']])
Z([[7],[3,'historyList']])
Z([[7],[3,'hotCount']])
Z([[7],[3,'hotList']])
Z([[7],[3,'isCitiesFail']])
Z([[7],[3,'isCitiesLoading']])
Z([[7],[3,'isLocationFail']])
Z([[7],[3,'isLocationLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_37=true;
var x=['./bus-miniprogram/pages/city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_37_1()
var xWP=_n('view')
_rz(z,xWP,'class',0,e,s,gg)
var oXP=_mz(z,'custom-navigation',['bind:navigateBack',1,'headerData',1],[],e,s,gg)
_(xWP,oXP)
var fYP=_mz(z,'main',['allList',3,'bind:getEventChannel',1,'bind:onLocationRefresh',2,'clickCityFrom',3,'currentCity',4,'historyCount',5,'historyList',6,'hotCount',7,'hotList',8,'isCitiesFail',9,'isCitiesLoading',10,'isLocationFail',11,'isLocationLoading',12],[],e,s,gg)
_(xWP,fYP)
_(r,xWP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/index.wxml'] = [$gwx72_XC_37, './bus-miniprogram/pages/city/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/index.wxml'] = $gwx72_XC_37( './bus-miniprogram/pages/city/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/index.js";define("bus-miniprogram/pages/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../utils/tools"),s=i(require("../../../npm/@mtfe/mt-weapp-city/index.js")),r=require("../../config/business"),o=t(require("./city-api")),c=t(require("../../common/lx")),l=t(require("../../utils/page")),u=require("./utils"),C=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,l.default)({data:{historyCount:6,hotCount:15,clickCityFrom:1,navigationHeight:(0,n.getNavigationHeight)().navigationHeight,headerData:{title:"",theme:"rgba(247,247,247,1)",isShowLeftArrow:!0,customBack:!0,arrowUrl:"https://p1.meituan.net/travelcube/05fe9a2a852ac7485c741d91e6174d661028.png"},currentCity:{name:"",code:""},historyList:(0,u.initHistoryList)(),hotList:(0,u.initHotList)(),allList:(0,u.initAllList)(),isLocationLoading:!0,isLocationFail:!1,isCitiesLoading:!0,isCitiesFail:!1},onLoad:function(t){var i=t.historyCount,e=void 0===i?6:i,n=t.hotCount,s=void 0===n?15:n,r=t.clickCityFrom,o=void 0===r?1:r;this.setData({historyCount:Number(e),hotCount:Number(s),clickCityFrom:Number(o)}),this.setData(a({},"headerData.title",this.data.clickCityFrom?"选择出发站":"选择到达站"))},onShow:function(){c.default.trafficPageView("40011612",{custom:{type:this.data.clickCityFrom?"start":"end"}}),this.data.clickCityFrom&&c.default.trafficModuleView("b_traffic_l1vvlycy_mv"),this.getCurrentCity(),this.getHistoryList(),this.getCities()},onUnload:function(){"function"==typeof c.default.trafficPageDisappear&&c.default.trafficPageDisappear()},getCurrentCity:function(){var t=this;s.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:r.TokenScene.CITY_PAGE_LOCATION_AUTO}}).then((function(i){if(!i)return Promise.reject();var n=i.name,s=i.id,c={name:n,code:""},l=C.getStorageSync(r.LOCATION_MAP),u=Date.parse(new Date),d=C.getStorageSync(r.LOCATION_MAP_EXPIRATION),h="mt"+s;if(l&&l[h]&&d>u){var f=l[h];f&&f.cityCode&&(c={name:f.cityName||n,code:f.cityCode||""}),t.setData({isLocationLoading:!1,currentCity:c})}else o.default.transferCityId({mtCityId:s}).then((function(i){i&&i.cityCode&&(c={name:i.cityName||n,code:i.cityCode||""}),t.setData({isLocationLoading:!1,currentCity:c}),C.setStorageSync(r.LOCATION_MAP,e(e({},l),{},a({},h,i))),C.setStorageSync(r.LOCATION_MAP_EXPIRATION,Date.parse(new Date)+r.LOCATION_MAP_EXPIRATION_PERIOD)}));return null})).catch((function(){t.setData({isLocationLoading:!1,isLocationFail:!0}),c.default.trafficModuleView("b_traffic_7i0peazz_mv")}))},getHistoryList:function(){var t=this.data.clickCityFrom?r.SEARCH_FROM:r.SEARCH_TO,i=C.getStorageSync(t)||[];i.length&&c.default.trafficModuleView("b_traffic_l2ottlvp_mv",{num:Math.min(i.length,this.data.historyCount)}),this.setData({historyList:i})},getCities:function(){var t=this.data.clickCityFrom;this.setData({isCitiesLoading:!0,isCitiesFail:!1}),t?this.getDepartureCities():this.getArrivalCities()},listMV:function(t,i,e){if(t.length&&c.default.trafficModuleView("b_traffic_mhg8qs6t_mv",{num:Math.min(t.length,this.data.hotCount)}),i.length){var a=i.reduce((function(t,i){return t+i.cityList.length}),0);c.default.trafficModuleView("b_traffic_sr69y8v5_mv",{num:a}),c.default.trafficModuleView("b_traffic_36bmgec7_mv",{type:e})}},getDepartureCities:function(){var t=this,i=C.getStorageSync(r.HOT_CITIES),e=C.getStorageSync(r.ALL_CITIES),a=C.getStorageSync(r.CITIES_EXPIRATION),n=Date.parse(new Date);if(i&&i.length&&e&&e.length&&a>n)return this.setData({hotList:i,allList:e,isCitiesLoading:!1,isCitiesFail:!1}),void this.listMV(i,e,"start");o.default.cityList({cityType:1,departureCityCode:"",departureCityName:""}).then((function(i){var e=i&&i.hotCityList||[],a=i&&i.allCityList||[];C.setStorageSync(r.HOT_CITIES,e),C.setStorageSync(r.ALL_CITIES,a),C.setStorageSync(r.CITIES_EXPIRATION,Date.parse(new Date)+r.CITIES_EXPIRATION_PERIOD),t.setData({hotList:e,allList:a,isCitiesLoading:!1,isCitiesFail:!1}),t.listMV(e,a,"start")})).catch((function(){t.setData({isCitiesLoading:!1,isCitiesFail:!0})}))},getArrivalCities:function(){var t=this,i=[],e=[];if((0,n.canIUse)("getOpenerEventChannelOn",this)?this.getOpenerEventChannel().on("toCities",(function(t){i=t.hotArrivalCities,e=t.allArrivalCities})):(0,n.canIUse)("pageGetOpenerEventChannelOn",this)&&this.page.getOpenerEventChannel().on("toCities",(function(t){i=t.hotArrivalCities,e=t.allArrivalCities})),i.length&&e.length)return this.setData({hotList:i,allList:e,isCitiesLoading:!1,isCitiesFail:!1}),void this.listMV(i,e,"end");var a=C.getStorageSync(r.SEARCH_FROM)||[],s={cityType:2,departureCityCode:a&&a.length&&a[0]&&a[0].city&&a[0].city.cityCode||"",departureCityName:a&&a.length&&a[0]&&a[0].city&&a[0].city.cityName||""};o.default.cityList(s).then((function(i){var e=i&&i.hotCityList||[],a=i&&i.allCityList||[];t.setData({hotList:e,allList:a,isCitiesLoading:!1,isCitiesFail:!1}),t.listMV(e,a,"end")})).catch((function(){t.setData({isCitiesLoading:!1,isCitiesFail:!0})}))},onLocationRefresh:function(){var t=this;this.setData({isLocationLoading:!0,isLocationFail:!1}),setTimeout((function(){s.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:r.TokenScene.CITY_PAGE_LOCATION_NOT_AUTO}}).then((function(i){if(!i)return Promise.reject();var n=i.name,s=i.id,c={name:n,code:""},l=C.getStorageSync(r.LOCATION_MAP);return o.default.transferCityId({mtCityId:s}).then((function(i){i&&i.cityCode&&(c={name:i.cityName||n,code:i.cityCode||""}),t.setData({currentCity:c,isLocationLoading:!1,isLocationFail:!1}),C.setStorageSync(r.LOCATION_MAP,e(e({},l),{},a({},"mt"+s,i))),C.setStorageSync(r.LOCATION_MAP_EXPIRATION,Date.parse(new Date)+r.LOCATION_MAP_EXPIRATION_PERIOD)})),null})).catch((function(){t.setData({isLocationLoading:!1,isLocationFail:!0})}))}),1e3)},getEventChannel:function(t){(0,n.channelEmit)(this,"onCitySelect",t.detail)},navigateBack:function(){C.navigateBack()}},d);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/city/index.js'});require("bus-miniprogram/pages/city/index.js");$gwx72_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_38 || [];
function gz$gwx72_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'bottomBarData']])
Z(z[0])
Z([3,'clickFilterTab'])
Z([3,'item-bar'])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[1,2]])
Z([3,'filter-icon'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'selected']],[[6],[[7],[3,'item']],[3,'icon_checked']],[[6],[[7],[3,'item']],[3,'icon']]])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_38=true;
var x=['./bus-miniprogram/pages/list/components/bottom-bar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_38_1()
var h1P=_v()
_(r,h1P)
var o2P=function(o4P,c3P,l5P,gg){
var t7P=_mz(z,'view',['bindtap',4,'class',1,'data-value',2],[],o4P,c3P,gg)
var e8P=_v()
_(t7P,e8P)
if(_oz(z,7,o4P,c3P,gg)){e8P.wxVkey=1
var o0P=_mz(z,'image',['class',8,'src',1],[],o4P,c3P,gg)
_(e8P,o0P)
}
else{e8P.wxVkey=2
var xAQ=_mz(z,'image',['class',10,'src',1],[],o4P,c3P,gg)
_(e8P,xAQ)
}
var b9P=_v()
_(t7P,b9P)
if(_oz(z,12,o4P,c3P,gg)){b9P.wxVkey=1
}
e8P.wxXCkey=1
e8P.wxXCkey=3
e8P.wxXCkey=3
b9P.wxXCkey=1
_(l5P,t7P)
return l5P
}
h1P.wxXCkey=4
_2z(z,2,o2P,e,s,gg,h1P,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/bottom-bar/index.wxml'] = [$gwx72_XC_38, './bus-miniprogram/pages/list/components/bottom-bar/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/bottom-bar/index.wxml'] = $gwx72_XC_38( './bus-miniprogram/pages/list/components/bottom-bar/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/bottom-bar/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/bottom-bar/index.js";define("bus-miniprogram/pages/list/components/bottom-bar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{bottomBarData:{type:Array,value:[]}},data:{},methods:{clickFilterTab:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).value;this.triggerEvent("handleBottomBar",e)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/bottom-bar/index.js'});require("bus-miniprogram/pages/list/components/bottom-bar/index.js");$gwx72_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_39 || [];
function gz$gwx72_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'catchtouchmove'])
Z([3,'half-modal'])
Z([3,'half-modal-view'])
Z([[2,'!'],[[7],[3,'isShow']]])
Z([a,[3,'top: '],[[7],[3,'navigationHeight']],[3,'px']])
Z([3,'hideModalHandler'])
Z([[7],[3,'headerData']])
Z([3,'title-content'])
Z(z[6])
Z([3,'back-arrow'])
Z([3,'https://p0.meituan.net/travelcube/6f4517c7b6eb6b4b07558779c51927902210.png'])
Z([3,'title-arrow arrow-rotated'])
Z([3,'https://p0.meituan.net/travelcube/4db7420f971332268686b16efc2f3c931113.png'])
Z([3,'clickConfirmBtn'])
Z([3,'handleStartDateChange'])
Z([[7],[3,'calendarRange']])
Z([[7],[3,'_cityData']])
Z([[7],[3,'startDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_39=true;
var x=['./bus-miniprogram/pages/list/components/change-city-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_39_1()
var fCQ=_v()
_(r,fCQ)
if(_oz(z,0,e,s,gg)){fCQ.wxVkey=1
var cDQ=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var hEQ=_mz(z,'view',['class',3,'hidden',1,'style',2],[],e,s,gg)
var oFQ=_mz(z,'custom-navigation',['bind:navigateBack',6,'headerData',1],[],e,s,gg)
var cGQ=_n('view')
_rz(z,cGQ,'class',8,e,s,gg)
var oHQ=_mz(z,'image',['catchtap',9,'class',1,'src',2],[],e,s,gg)
_(cGQ,oHQ)
var lIQ=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(cGQ,lIQ)
_(oFQ,cGQ)
_(hEQ,oFQ)
var aJQ=_mz(z,'change-city-calendar',['bind:clickBtn',14,'bind:handleStartDateChange',1,'calendarRange',2,'cityData',3,'startDate',4],[],e,s,gg)
_(hEQ,aJQ)
_(cDQ,hEQ)
_(fCQ,cDQ)
}
fCQ.wxXCkey=1
fCQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/change-city-modal/index.wxml'] = [$gwx72_XC_39, './bus-miniprogram/pages/list/components/change-city-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/change-city-modal/index.wxml'] = $gwx72_XC_39( './bus-miniprogram/pages/list/components/change-city-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/change-city-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/change-city-modal/index.js";define("bus-miniprogram/pages/list/components/change-city-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../../../utils/util")),a=require("../../../../utils/tools"),i=t(require("../../../../common/lx"));Component({externalClasses:["container-class"],properties:{modalData:{type:Object,value:{}},cityData:{type:Object,value:{},observer:function(t){this.setData({_cityData:t})}},selectDate:{type:String,value:"",observer:function(t){this.setData({startDate:t})}},calendarRange:{type:Number,value:30}},options:{multipleSlots:!0},data:{isIPX:e.default.isIphoneX(),isShow:!1,navigationHeight:(0,a.getNavigationHeight)().navigationHeight,startDate:"",_cityData:{},headerData:{showTitle:!1,title:"更换车次",isShowLeftArrow:!1,theme:"#fff",customBack:!0}},observers:{"modalData.isShow":function(t){this.setData({isShow:t}),t&&i.default.trafficModuleView("b_traffic_xfd96lg1_mv")}},methods:{catchtouchmove:function(){},handleStartDateChange:function(t){var e=t&&t.detail;this.setData({startDate:e})},clickConfirmBtn:function(t){i.default.trafficModuleClick("b_traffic_a6b76552_mc"),this.triggerEvent("leftbtnhandler",t&&t.detail)},hideModalHandler:function(){this.triggerEvent("hideModalHandler")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/change-city-modal/index.js'});require("bus-miniprogram/pages/list/components/change-city-modal/index.js");$gwx72_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_40 || [];
function gz$gwx72_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rightbtnhandler'])
Z([[7],[3,'changeScheduleModalData']])
Z([3,'change-schedule-modal-content'])
Z([3,'display: flex; align-items: center;'])
Z([3,'showChangeScheduleTip'])
Z([3,'info-icon'])
Z([3,'https://p0.meituan.net/travelcube/749ba714a47e5cef6c82835ff8d952491098.png'])
Z([3,'closeChangeScheduleTip'])
Z([1,1])
Z([[7],[3,'changeScheduleTipIndex']])
Z([[7],[3,'changeScheduleTipPosition']])
Z([[7],[3,'changeScheduleTipText']])
Z([3,'change-schedule-desc'])
Z([[7],[3,'insuranceText']])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_40=true;
var x=['./bus-miniprogram/pages/list/components/change-schedule-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_40_1()
var eLQ=_mz(z,'half-modal',['bind:rightbtnhandler',0,'modalData',1],[],e,s,gg)
var bMQ=_n('view')
_rz(z,bMQ,'class',2,e,s,gg)
var oNQ=_n('view')
_rz(z,oNQ,'style',3,e,s,gg)
var xOQ=_mz(z,'image',['catchtap',4,'class',1,'src',2],[],e,s,gg)
_(oNQ,xOQ)
var oPQ=_mz(z,'tip',['bind:closeTip',7,'index',1,'nowIndex',2,'position',3,'text',4],[],e,s,gg)
_(oNQ,oPQ)
_(bMQ,oNQ)
var fQQ=_n('view')
_rz(z,fQQ,'class',12,e,s,gg)
var cRQ=_v()
_(fQQ,cRQ)
if(_oz(z,13,e,s,gg)){cRQ.wxVkey=1
}
var hSQ=_v()
_(fQQ,hSQ)
if(_oz(z,14,e,s,gg)){hSQ.wxVkey=1
}
cRQ.wxXCkey=1
hSQ.wxXCkey=1
_(bMQ,fQQ)
_(eLQ,bMQ)
_(r,eLQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/change-schedule-modal/index.wxml'] = [$gwx72_XC_40, './bus-miniprogram/pages/list/components/change-schedule-modal/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/change-schedule-modal/index.wxml'] = $gwx72_XC_40( './bus-miniprogram/pages/list/components/change-schedule-modal/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/change-schedule-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/change-schedule-modal/index.js";define("bus-miniprogram/pages/list/components/change-schedule-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{changeScheduleModalData:{type:Object,value:{modalTitle:"改签",isShow:!1,showCloseBtn:!0,leftBtnText:"取消",rightBtnText:"确认改签"}},ticketCount:{type:Number,value:1},changeFee:{type:Number,value:0},insuranceText:{type:String,value:""}},data:{changeScheduleTipText:"改签手续费为车站或供应商收取，平台代收",changeScheduleTipIndex:-1,changeScheduleTipPosition:{top:"176rpx",left:"172rpx",textAlign:"left"}},methods:{rightbtnhandler:function(){this.triggerEvent("createChangeScheduleOrder")},showChangeScheduleTip:function(){this.setData({changeScheduleTipIndex:1})},closeChangeScheduleTip:function(){this.setData({changeScheduleTipIndex:-1})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/change-schedule-modal/index.js'});require("bus-miniprogram/pages/list/components/change-schedule-modal/index.js");$gwx72_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_41 || [];
function gz$gwx72_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-image'])
Z([3,'https://p0.meituan.net/travelcube/6ec9b0da17e15729df437144945fd610147151.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_41=true;
var x=['./bus-miniprogram/pages/list/components/coupon-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_41_1()
var cUQ=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,cUQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/coupon-content/index.wxml'] = [$gwx72_XC_41, './bus-miniprogram/pages/list/components/coupon-content/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/coupon-content/index.wxml'] = $gwx72_XC_41( './bus-miniprogram/pages/list/components/coupon-content/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/coupon-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/coupon-content/index.js";define("bus-miniprogram/pages/list/components/coupon-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../utils/util"),e=0;Component({properties:{couponInfo:{type:Object,value:null,observer:function(){this.initCouponInfo()}}},data:{countDownTime:["00","00","00"],timeUnit:["时","分","秒"]},methods:{receiveCoupon:function(){this.triggerEvent("receiveCoupon","receive"),clearInterval(e),e=null},initCouponInfo:function(){var t=this,n=this.data.couponInfo&&this.data.couponInfo.endTime||0,o=(new Date).getTime();n-o>0?(e&&clearInterval(e),e=setInterval((function(){t.showLeftTimer(n)}),1e3)):this.setData({countDownTime:["00","00","00"]})},showLeftTimer:function(t){var n=this.getVoucherPopTimeInfo(t);return n?this.setData({countDownTime:n}):(this.setData({countDownTime:["00","00","00"]}),clearInterval(e),e=null),null},getVoucherPopTimeInfo:function(e){var n=(0,t.getLeftTimer)(e);if(n){var o=n.days,i=n.hours,a=n.minutes,r=n.seconds;if(o&&o>0)return["".concat((0,t.formatTimeDisplay)(24*o+i)),"".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(i&&i>0)return["".concat((0,t.formatTimeDisplay)(i)),"".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(a&&a>0)return["00","".concat((0,t.formatTimeDisplay)(a)),"".concat((0,t.formatTimeDisplay)(r))];if(r&&r>0)return["00","00","".concat((0,t.formatTimeDisplay)(r))]}return null}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/coupon-content/index.js'});require("bus-miniprogram/pages/list/components/coupon-content/index.js");$gwx72_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_42 || [];
function gz$gwx72_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'leftBtnHandle'])
Z(z[0])
Z([3,'confirmBtnHandle'])
Z([[7],[3,'filterModalData']])
Z([3,'filter-container'])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'filterData']],[3,'data']])
Z(z[5])
Z([3,'clickFilterTitle'])
Z([a,[3,'filter-name '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedIndex']],[[7],[3,'index']]],[1,'black-name'],[1,'grey-name']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'selected']])
Z([3,'right-container'])
Z([1,true])
Z([3,'clickAllSelected'])
Z([3,'filter-condition-list'])
Z([3,'filter-checked'])
Z([[2,'?:'],[[7],[3,'isAllSelected']],[[7],[3,'selectImage']],[[7],[3,'unSelectImage']]])
Z(z[5])
Z([3,'list'])
Z([[7],[3,'currentCondition']])
Z(z[5])
Z([3,'clickItem'])
Z(z[16])
Z(z[11])
Z(z[17])
Z([[2,'?:'],[[6],[[7],[3,'list']],[3,'selected']],[[7],[3,'selectImage']],[[7],[3,'unSelectImage']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_42=true;
var x=['./bus-miniprogram/pages/list/components/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_42_1()
var lWQ=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:leftbtnhandler',1,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var aXQ=_n('view')
_rz(z,aXQ,'class',4,e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_mz(z,'view',['catchtap',9,'class',1,'data-index',2],[],o2Q,b1Q,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,12,o2Q,b1Q,gg)){c6Q.wxVkey=1
}
c6Q.wxXCkey=1
_(x3Q,f5Q)
return x3Q
}
tYQ.wxXCkey=2
_2z(z,7,eZQ,e,s,gg,tYQ,'item','index','index')
var h7Q=_mz(z,'scroll-view',['class',13,'scrollY',1],[],e,s,gg)
var o8Q=_mz(z,'view',['catchtap',15,'class',1],[],e,s,gg)
var c9Q=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(o8Q,c9Q)
_(h7Q,o8Q)
var o0Q=_v()
_(h7Q,o0Q)
var lAR=function(tCR,aBR,eDR,gg){
var oFR=_mz(z,'view',['catchtap',23,'class',1,'data-index',2],[],tCR,aBR,gg)
var xGR=_mz(z,'image',['class',26,'src',1],[],tCR,aBR,gg)
_(oFR,xGR)
_(eDR,oFR)
return eDR
}
o0Q.wxXCkey=4
_2z(z,21,lAR,e,s,gg,o0Q,'list','index','index')
_(aXQ,h7Q)
_(lWQ,aXQ)
_(r,lWQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/filter/index.wxml'] = [$gwx72_XC_42, './bus-miniprogram/pages/list/components/filter/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/filter/index.wxml'] = $gwx72_XC_42( './bus-miniprogram/pages/list/components/filter/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/filter/index.js";define("bus-miniprogram/pages/list/components/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/defineProperty"),i=t(require("../../../../common/lx"));Component({properties:{filterModalData:{type:Object,value:{}},filterData:{type:Object,value:{}}},data:{_filterData:{},currentCondition:[],isAllSelected:!1,unSelectImage:"https://p1.meituan.net/travelcube/9449798500f690859186b79d45e8c9a11087.png",selectImage:"https://p0.meituan.net/travelcube/de61da70396f95b4cc8e143fadfeeed01401.png",selectedIndex:0},observers:{filterData:function(t){this.initData(t)},currentCondition:function(t){var i=!0;if(t&&Array.isArray(t)){var a=t.filter((function(t){return t.selected}));t.length!==a.length&&(i=!1),0===a.length&&(i=!0);var n=t.some((function(t){return t.selected}));this.setData(e({isAllSelected:i},"_filterData["+this.data.selectedIndex+"].selected",n))}}},methods:{initData:function(t){var e=JSON.parse(JSON.stringify(t&&t.data||[]));this.setData({selectedIndex:0,_filterData:e,currentCondition:e&&e[0].list||[]})},initSelectedIndex:function(){this.setData({selectedIndex:0})},clickFilterTitle:function(t){var e=(t&&t.currentTarget&&t.currentTarget.dataset).index;this.setData({selectedIndex:e,currentCondition:this.data._filterData[e].list||[]}),this.reportFilterMC(e)},reportFilterMC:function(t){switch(t){case 0:i.default.trafficModuleClick("b_traffic_hfcfkbcz_mc");break;case 1:i.default.trafficModuleClick("b_traffic_keh0u5oz_mc");break;case 2:i.default.trafficModuleClick("b_traffic_8e63975c_mc")}},clickAllSelected:function(){var t=this.data.currentCondition.map((function(t){return Object.assign({},t,{selected:!1})}));this.setData(e(e({},"_filterData["+this.data.selectedIndex+"].list",t),"currentCondition",t))},clickItem:function(t){var i=this,a=(t&&t.currentTarget&&t.currentTarget.dataset).index,n=this.data.currentCondition.map((function(t,e){return e===a?Object.assign({},t,{selected:!i.data.currentCondition[a].selected}):t}));this.setData(e({currentCondition:n},"_filterData["+this.data.selectedIndex+"].list["+a+"].selected",!this.data.currentCondition[a].selected))},leftBtnHandle:function(){this.initData(this.data.filterData),this.triggerEvent("closeFilterModal"),i.default.trafficModuleClick("b_traffic_psi39560_mc")},confirmBtnHandle:function(){this.triggerEvent("confirmFilterData",this.data._filterData),this.reportFilterConditionAndContent(this.data._filterData)},reportFilterConditionAndContent:function(t){var e="",a="";t&&t.length&&(e=t.reduce((function(t,e){return t+e.name+","}),""),t.forEach((function(t){t&&t.list&&t.list.length&&t.list.forEach((function(t){t&&t.label&&(a=a+t.label+",")}))})),i.default.trafficModuleClick("b_traffic_r7rwicnu_mc",{content:e,message:a}))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/filter/index.js'});require("bus-miniprogram/pages/list/components/filter/index.js");$gwx72_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_43 || [];
function gz$gwx72_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'line-date'])
Z([3,'scroll-line'])
Z([[7],[3,'navScrollLeft']])
Z([1,true])
Z(z[3])
Z([1,false])
Z([3,'selectDateHanler'])
Z([3,'all-date'])
Z([3,'all-date-img'])
Z([3,'https://p1.meituan.net/travelcube/4f1b6061f5943716720cb27d61b6e93d2857.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_43=true;
var x=['./bus-miniprogram/pages/list/components/line-date/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_43_1()
var fIR=_n('view')
_rz(z,fIR,'class',0,e,s,gg)
var cJR=_mz(z,'scroll-view',['class',1,'scrollLeft',1,'scrollWithAnimation',2,'scrollX',3,'throttle',4],[],e,s,gg)
_(fIR,cJR)
var hKR=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var oLR=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(hKR,oLR)
_(fIR,hKR)
_(r,fIR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/line-date/index.wxml'] = [$gwx72_XC_43, './bus-miniprogram/pages/list/components/line-date/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/line-date/index.wxml'] = $gwx72_XC_43( './bus-miniprogram/pages/list/components/line-date/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/line-date/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/line-date/index.js";define("bus-miniprogram/pages/list/components/line-date/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{dates:{type:Array,value:[]},ulWidth:{type:String,value:"2700rpx"},navScrollLeft:{type:Number,value:0}},data:{},methods:{changeDate:function(e){this.triggerEvent("changeDate",e.currentTarget&&e.currentTarget.dataset)},selectDateHanler:function(){this.triggerEvent("selectDateHanler")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/line-date/index.js'});require("bus-miniprogram/pages/list/components/line-date/index.js");$gwx72_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_44 || [];
function gz$gwx72_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'_backUpList']])
Z([3,'index'])
Z([3,'selectDate'])
Z([3,'back-up-bus'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'ticketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_44=true;
var x=['./bus-miniprogram/pages/list/components/list-back-up/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_44_1()
var oNR=_v()
_(r,oNR)
var lOR=function(tQR,aPR,eRR,gg){
var oTR=_mz(z,'view',['catchtap',3,'class',1,'data-value',2],[],tQR,aPR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,6,tQR,aPR,gg)){xUR.wxVkey=1
}
xUR.wxXCkey=1
_(eRR,oTR)
return eRR
}
oNR.wxXCkey=2
_2z(z,1,lOR,e,s,gg,oNR,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-back-up/index.wxml'] = [$gwx72_XC_44, './bus-miniprogram/pages/list/components/list-back-up/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-back-up/index.wxml'] = $gwx72_XC_44( './bus-miniprogram/pages/list/components/list-back-up/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-back-up/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-back-up/index.js";define("bus-miniprogram/pages/list/components/list-back-up/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../npm/date-fns/format/index.js")),a=e(require("../../../../common/lx")),r=e(require("../../../../utils/util"));Component({properties:{backUpList:{type:Array,value:[]}},data:{_backUpList:[]},ready:function(){a.default.trafficModuleView("b_traffic_y4b80kt8_mv")},observers:{backUpList:function(e){var t=this;if(e&&e.length){var r=e.map((function(e){return Object.assign(e,{formDateWeekStr:t.getWeek(e.departureDateStr)})}));r.forEach((function(e){a.default.trafficModuleView("b_traffic_sm3suisr_mv",{go_date:e.departureDateStr,message:e.formDateWeekStr+e.minRemainTicket>10?"有票":"票少"})})),this.setData({_backUpList:r})}}},methods:{getWeek:function(e){var a=(0,t.default)(e,"MM月DD日"),i=new Date(e),u=r.default.getWeekByDate(i);return"".concat(a," ").concat(u)},selectDate:function(e){var t=(e&&e.currentTarget&&e.currentTarget.dataset).value;a.default.trafficModuleClick("b_traffic_sm3suisr_mc",{go_date:t.departureDateStr,message:t.formDateWeekStr+t.minRemainTicket>10?"有票":"票少"}),this.triggerEvent("changeDate",{date:t.departureDateStr})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-back-up/index.js'});require("bus-miniprogram/pages/list/components/list-back-up/index.js");$gwx72_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_45 || [];
function gz$gwx72_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickFolder'])
Z([3,'fold-arrow'])
Z([3,'https://p0.meituan.net/travelcube/ec9ca5a7d37f551ffefc7bb339a3e61d657.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_45=true;
var x=['./bus-miniprogram/pages/list/components/list-fold-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_45_1()
var fWR=_mz(z,'image',['bindtap',0,'class',1,'src',1],[],e,s,gg)
_(r,fWR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-fold-item/index.wxml'] = [$gwx72_XC_45, './bus-miniprogram/pages/list/components/list-fold-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-fold-item/index.wxml'] = $gwx72_XC_45( './bus-miniprogram/pages/list/components/list-fold-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-fold-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-fold-item/index.js";define("bus-miniprogram/pages/list/components/list-fold-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{listItem:{type:Object,value:{}},isScheduleFold:{type:Boolean,value:!0}},data:{},methods:{clickFolder:function(){var e=this;this.setData({isScheduleFold:!this.data.isScheduleFold},(function(){e.triggerEvent("scheduleFoldChanged",e.data.isScheduleFold)}))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-fold-item/index.js'});require("bus-miniprogram/pages/list/components/list-fold-item/index.js");$gwx72_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_46 || [];
function gz$gwx72_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'_busList']])
Z([3,'mtScheduleNo'])
Z([3,'clickItem'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'+'],[1,'schedule-'],[[6],[[7],[3,'item']],[3,'mtScheduleNo']]])
Z([3,'position: relative;'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'FILTER-AND-RECOMMEND']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'FOLD-INACTIVE-SCHEDULES']])
Z([3,'scheduleFoldChanged'])
Z([[7],[3,'isScheduleFold']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'TICKET-RESERVE']])
Z([3,'reserve'])
Z(z[5])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'BOTTOM-LOGO']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'NORMAL']])
Z([3,'list-item'])
Z([3,'busListItem'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'isOrderHistory']],[1,true]]])
Z([3,'margin: 0 8rpx; background: #fff; border-radius: 12px;'])
Z([3,'setActiveScheduleItem'])
Z([3,'setNowTipIndex'])
Z(z[5])
Z(z[6])
Z([[7],[3,'nowTipIndex']])
Z([[7],[3,'scheduleTypeMap']])
Z([[2,'==='],[[7],[3,'activeScheduleIndex']],[[7],[3,'index']]])
Z([[7],[3,'activeProductTabIndex']])
Z([3,'activeProductTabChange'])
Z([3,'reserveXproduct'])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_46=true;
var x=['./bus-miniprogram/pages/list/components/list-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_46_1()
var hYR=_v()
_(r,hYR)
var oZR=function(o2R,c1R,l3R,gg){
var t5R=_mz(z,'view',['bindtap',4,'data-index',1,'data-value',2,'id',3,'style',4],[],o2R,c1R,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,9,o2R,c1R,gg)){e6R.wxVkey=1
var fAS=_n('list-tips-item')
_rz(z,fAS,'listItem',10,o2R,c1R,gg)
_(e6R,fAS)
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,11,o2R,c1R,gg)){b7R.wxVkey=1
var cBS=_mz(z,'list-fold-item',['bind:scheduleFoldChanged',12,'isScheduleFold',1,'listItem',2],[],o2R,c1R,gg)
_(b7R,cBS)
}
var o8R=_v()
_(t5R,o8R)
if(_oz(z,15,o2R,c1R,gg)){o8R.wxVkey=1
var hCS=_mz(z,'list-ticket-reserve',['bind:reserve',16,'data-index',1],[],o2R,c1R,gg)
_(o8R,hCS)
}
var x9R=_v()
_(t5R,x9R)
if(_oz(z,18,o2R,c1R,gg)){x9R.wxVkey=1
var oDS=_n('meituan-logo')
_(x9R,oDS)
}
var o0R=_v()
_(t5R,o0R)
if(_oz(z,19,o2R,c1R,gg)){o0R.wxVkey=1
var cES=_mz(z,'view',['class',20,'id',1],[],o2R,c1R,gg)
var oFS=_v()
_(cES,oFS)
if(_oz(z,22,o2R,c1R,gg)){oFS.wxVkey=1
}
var lGS=_n('view')
_rz(z,lGS,'style',23,o2R,c1R,gg)
var tIS=_mz(z,'list-normal-item',['bind:setActiveScheduleItem',24,'bind:setNowTipIndex',1,'index',2,'item',3,'nowTipIndex',4,'scheduleTypeMap',5],[],o2R,c1R,gg)
_(lGS,tIS)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,30,o2R,c1R,gg)){aHS.wxVkey=1
var eJS=_mz(z,'xproduct-group-tabs',['activeTabIndex',31,'bind:activeTabChange',1,'bind:reserveXproduct',2,'index',3,'item',4],[],o2R,c1R,gg)
_(aHS,eJS)
}
aHS.wxXCkey=1
aHS.wxXCkey=3
_(cES,lGS)
oFS.wxXCkey=1
_(o0R,cES)
}
e6R.wxXCkey=1
e6R.wxXCkey=3
b7R.wxXCkey=1
b7R.wxXCkey=3
o8R.wxXCkey=1
o8R.wxXCkey=3
x9R.wxXCkey=1
x9R.wxXCkey=3
o0R.wxXCkey=1
o0R.wxXCkey=3
_(l3R,t5R)
return l3R
}
hYR.wxXCkey=4
_2z(z,2,oZR,e,s,gg,hYR,'item','index','mtScheduleNo')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-item/index.wxml'] = [$gwx72_XC_46, './bus-miniprogram/pages/list/components/list-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-item/index.wxml'] = $gwx72_XC_46( './bus-miniprogram/pages/list/components/list-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-item/index.js";define("bus-miniprogram/pages/list/components/list-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{busList:{type:Array,value:[]},isScheduleFold:{type:Boolean,value:!0},activeScheduleIndex:{type:Number,value:-1},activeProductTabIndex:{type:Number,value:0},scheduleTypeMap:{type:Object,value:{}}},data:{tipText:"",tipPosition:{top:"0rpx",left:"0rpx",textAlign:"left"},nowTipIndex:-1,_busList:[]},lifetimes:{ready:function(){this.getItemHeight()}},ready:function(){this.getItemHeight()},observers:{busList:function(e){var i=this,r=e.map((function(e){return t(t({},e),{},{coachType:i.isChinese(e.coachType)})}));this.setData({_busList:r})}},methods:{getItemHeight:function(){var t=this;this.createSelectorQuery().select("#busListItem").boundingClientRect((function(e){t.triggerEvent("getItemHeight",e)})).exec()},clickItem:function(t){this.data.nowTipIndex>-1?this.setData({nowTipIndex:-1}):(this.triggerEvent("setClickItemOffsetTop",t.currentTarget&&t.currentTarget.offsetTop),this.triggerEvent("clickItem",t.currentTarget&&t.currentTarget.dataset))},clickTip:function(t){var e=t.currentTarget&&t.currentTarget.dataset,i=e.data,r=e.type,a=e.index;if(2===i.displayStatus){switch(Number(r)){case 1:this.setData({tipText:"流水滚动发布，".concat(i.lastDepartureTimeStr,"前均可乘车"),tipPosition:{top:"96rpx",left:"128rpx",textAlign:"left"}});break;case 2:this.setData({tipText:"耗时仅供参考，受天气、运行路线以及路况等影响，以实际运营时间为准",tipPosition:{top:"184rpx",left:"94rpx",textAlign:"left"}});break;case 3:this.setData({tipText:"该车次为过路车，下车点可能不在车站内，乘车前请跟司机确认下车点",tipPosition:{top:"180rpx",left:"50rpx",textAlign:"right"}});break;default:this.setData({tipText:"流水滚动发布，".concat(i.lastDepartureTimeStr,"前均可乘车"),tipPosition:{top:"180rpx",left:"112rpx",textAlign:"left"}})}this.data.nowTipIndex===a?this.setData({nowTipIndex:-1}):this.setData({nowTipIndex:a})}},closeTip:function(){this.setData({nowTipIndex:-1})},setNowTipIndex:function(t){this.setData({nowTipIndex:t.detail})},setActiveScheduleItem:function(t){var e=t.detail;this.triggerEvent("setActiveScheduleItem",e)},isChinese:function(t){return/^[\u4e00-\u9fa5]+$/.test(t)?t:"大客车"},reserve:function(t){this.triggerEvent("reserveTicket",t&&t.currentTarget&&t.currentTarget.dataset)},scheduleFoldChanged:function(t){this.triggerEvent("scheduleFoldChanged",t&&t.detail)},activeProductTabChange:function(t){this.triggerEvent("activeProductTabChange",t&&t.detail)},reserveXproduct:function(t){this.triggerEvent("reserveXproduct",t&&t.detail)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-item/index.js'});require("bus-miniprogram/pages/list/components/list-item/index.js");$gwx72_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_47 || [];
function gz$gwx72_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'_neighborRouteList']])
Z([3,'index'])
Z([3,'selectRoute'])
Z([3,'neighbor-route-bus'])
Z([[7],[3,'item']])
Z([3,'city-arrow'])
Z([3,'https://p0.meituan.net/travelcube/a12d44f69b90c8af6339a30ccaaf4caa615.png'])
Z([[6],[[7],[3,'item']],[3,'ticketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_47=true;
var x=['./bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_47_1()
var oLS=_v()
_(r,oLS)
var xMS=function(fOS,oNS,cPS,gg){
var oRS=_mz(z,'view',['catchtap',3,'class',1,'data-value',2],[],fOS,oNS,gg)
var oTS=_mz(z,'image',['class',6,'src',1],[],fOS,oNS,gg)
_(oRS,oTS)
var cSS=_v()
_(oRS,cSS)
if(_oz(z,8,fOS,oNS,gg)){cSS.wxVkey=1
}
cSS.wxXCkey=1
_(cPS,oRS)
return cPS
}
oLS.wxXCkey=4
_2z(z,1,xMS,e,s,gg,oLS,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'] = [$gwx72_XC_47, './bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml'] = $gwx72_XC_47( './bus-miniprogram/pages/list/components/list-neighbor-route/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-neighbor-route/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-neighbor-route/index.js";define("bus-miniprogram/pages/list/components/list-neighbor-route/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../npm/date-fns/format/index.js")),r=e(require("../../../../common/lx"));Component({properties:{neighborRouteList:{type:Array,value:[]}},data:{_neighborRouteList:[]},observers:{neighborRouteList:function(e){if(e&&e.length){var r=e.map((function(e){return Object.assign(e,{formDateStr:(0,t.default)(e.departureDateStr,"MM月DD日")})}));this.setData({_neighborRouteList:r})}}},lifetimes:{attached:function(){var e=this.data._neighborRouteList[0]||{};r.default.trafficModuleView("b_traffic_8seelfvh_mv",{arrive_city_code:e.arriveCityCode,bus_date:e.departureDateStr,depart_city_code:e.departCityCode})}},methods:{selectRoute:function(e){var t=(e&&e.currentTarget&&e.currentTarget.dataset).value,a=void 0===t?{}:t;r.default.trafficModuleClick("b_traffic_8seelfvh_mc",{arrive_city_code:a.arriveCityCode,bus_date:a.departureDateStr,depart_city_code:a.departCityCode}),this.triggerEvent("changeRoute",{departureCityName:a.departCityName,departureCityCode:a.departCityCode,departureStationName:a.departStationName,arrivalCityName:a.arriveCityName,arrivalCityCode:a.arriveCityCode,arrivalStationName:a.arriveStationName,startDate:a.departureDateStr})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-neighbor-route/index.js'});require("bus-miniprogram/pages/list/components/list-neighbor-route/index.js");$gwx72_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_48 || [];
function gz$gwx72_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'no-data-container'])
Z([3,'no-data-info'])
Z([3,'no-data-image'])
Z([3,'https://p0.meituan.net/travelcube/0a57929bdc943cc96ba4cb1183aa11832025.png'])
Z([3,'no-data-tips-container'])
Z([[2,'||'],[[7],[3,'hasRouteReserve']],[[7],[3,'hasSaleRemind']]])
Z([[7],[3,'hasRefresh']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'stationConsultTip']],[[7],[3,'depStationList']]],[[6],[[7],[3,'depStationList']],[3,'length']]])
Z([3,'station-info'])
Z([a,[3,'margin-top: '],[[2,'?:'],[[2,'||'],[[2,'||'],[[7],[3,'hasRouteReserve']],[[7],[3,'hasSaleRemind']]],[[7],[3,'hasRefresh']]],[1,'42rpx'],[1,'24rpx']]])
Z([3,'station'])
Z([[12],[[6],[[7],[3,'fold']],[3,'foldList']],[[5],[[5],[[7],[3,'stationListFolded']]],[[7],[3,'depStationList']]]])
Z([3,'index'])
Z([3,'number'])
Z([[6],[[7],[3,'station']],[3,'stationNumbers']])
Z(z[12])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'station']],[3,'stationNumbers']],[3,'length']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'depStationList']],[3,'length']],[1,2]])
Z([3,'clickFolder'])
Z([a,[3,'fold-arrow '],[[2,'?:'],[[7],[3,'stationListFolded']],[1,''],[1,'fold-arrow-rotate']]])
Z([3,'https://p1.meituan.net/travelcube/75528977dc4dea3981e36ca4cf5b0873344.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_48=true;
var x=['./bus-miniprogram/pages/list/components/list-no-data/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_48_1()
var aVS=_n('view')
_rz(z,aVS,'class',0,e,s,gg)
var eXS=_n('view')
_rz(z,eXS,'class',1,e,s,gg)
var bYS=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(eXS,bYS)
var oZS=_n('view')
_rz(z,oZS,'class',4,e,s,gg)
var x1S=_v()
_(oZS,x1S)
if(_oz(z,5,e,s,gg)){x1S.wxVkey=1
}
var o2S=_v()
_(oZS,o2S)
if(_oz(z,6,e,s,gg)){o2S.wxVkey=1
}
x1S.wxXCkey=1
o2S.wxXCkey=1
_(eXS,oZS)
_(aVS,eXS)
var tWS=_v()
_(aVS,tWS)
if(_oz(z,7,e,s,gg)){tWS.wxVkey=1
var f3S=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var h5S=_v()
_(f3S,h5S)
var o6S=function(o8S,c7S,l9S,gg){
var tAT=_v()
_(l9S,tAT)
var eBT=function(oDT,bCT,xET,gg){
var fGT=_v()
_(xET,fGT)
if(_oz(z,16,oDT,bCT,gg)){fGT.wxVkey=1
}
fGT.wxXCkey=1
return xET
}
tAT.wxXCkey=2
_2z(z,14,eBT,o8S,c7S,gg,tAT,'number','index','index')
return l9S
}
h5S.wxXCkey=2
_2z(z,11,o6S,e,s,gg,h5S,'station','index','index')
var c4S=_v()
_(f3S,c4S)
if(_oz(z,17,e,s,gg)){c4S.wxVkey=1
var cHT=_mz(z,'image',['bindtap',18,'class',1,'src',2],[],e,s,gg)
_(c4S,cHT)
}
c4S.wxXCkey=1
c4S.wxXCkey=3
_(tWS,f3S)
}
tWS.wxXCkey=1
tWS.wxXCkey=3
_(r,aVS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-no-data/index.wxml'] = [$gwx72_XC_48, './bus-miniprogram/pages/list/components/list-no-data/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-no-data/index.wxml'] = $gwx72_XC_48( './bus-miniprogram/pages/list/components/list-no-data/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-no-data/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-no-data/index.js";define("bus-miniprogram/pages/list/components/list-no-data/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../common/lx")),a=e(require("./compatible-wx-mmp")),i=require("../../../../config/business"),s=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{hasRouteReserve:{type:Boolean,value:!1},hasRefresh:{type:Boolean,value:!1},hasSaleRemind:{type:Boolean,value:!1},hasMarginTop:{type:Boolean,value:!1},noDataTips:{type:String,value:""},hasBackUp:{type:Boolean,value:!1},sceneNote:{type:Object,value:{},observer:function(){this.initNoDataTip(),this.initStationConsultInfo()}}},data:{reserveText:"",stationConsultTip:"",depStationList:[],stationListFolded:!0},ready:function(){var e=(this.data.sceneNote||{}).reserveStatus;this.data.hasRouteReserve&&e!==i.RESERVE_STATUS.HIDE_RESERVE&&t.default.trafficModuleView("b_traffic_2w4dbc97_mv"),this.data.hasBackUp&&t.default.trafficModuleView("b_traffic_6sqrxvpi_mv"),this.initNoDataTip()},methods:Object.assign({initStationConsultInfo:function(){var e=(this.data.sceneNote||{}).stationConsultInfo||{},a=e.stationConsultTip,i=void 0===a?"":a,s=e.depStationList,o=void 0===s?[]:s;i&&o&&o.length&&t.default.trafficModuleView("b_traffic_hju5v5qp_mv"),this.setData({stationConsultTip:i,depStationList:o})},reserve:function(){var e=this.data.sceneNote.reserveStatus;this.data.hasRouteReserve&&e!==i.RESERVE_STATUS.RESERVED&&(t.default.trafficModuleClick("b_traffic_hgfack7u_mc"),this.triggerEvent("reserveRoute")),this.data.hasSaleRemind&&e!==i.RESERVE_STATUS.RESERVED&&this.triggerEvent("saleRemind")},refreshList:function(){this.triggerEvent("refreshList")},call:function(e){var a=(e.currentTarget&&e.currentTarget.dataset).number;t.default.trafficModuleClick("b_traffic_hju5v5qp_mc"),s.makePhoneCall({phoneNumber:a||""})},clickFolder:function(){this.setData({stationListFolded:!this.data.stationListFolded})}},a.default)});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-no-data/index.js'});require("bus-miniprogram/pages/list/components/list-no-data/index.js");$gwx72_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_49 || [];
function gz$gwx72_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'list-normal-item '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[1,'list-item-disable'],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'scheduleTypeText']],[[6],[[7],[3,'item']],[3,'scheduleTips']]])
Z([3,'ticket-close-tip'])
Z([a,[3,'margin-bottom: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'scheduleTips']],[1,'26rpx'],[1,'20rpx']]])
Z([[6],[[7],[3,'item']],[3,'scheduleTypeText']])
Z([3,'clickScheduleType'])
Z([3,'vertical-middle'])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]])
Z([3,'bus-type-more'])
Z([3,'https://p0.meituan.net/travelcube/ca4470a95f902ba7935f90cff2aa2ed1720.png'])
Z(z[9])
Z([3,'https://p0.meituan.net/travelcube/47f16a6d80f327d8e0817823de4f96ef659.png'])
Z([[6],[[7],[3,'item']],[3,'scheduleTips']])
Z([3,'list-item-inner'])
Z([3,'item-time'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'scheduleType']],[1,1]])
Z([3,'text-md'])
Z(z[8])
Z([3,'station-icon'])
Z([3,'https://p1.meituan.net/travelcube/7cba41926edc93c4007a527fabffc9532412.png'])
Z(z[19])
Z([3,'https://p0.meituan.net/travelcube/d25b9163e09223552bd41b041185f3bc2348.png'])
Z(z[17])
Z([3,'margin-top: 18rpx;'])
Z(z[8])
Z(z[19])
Z([3,'https://p0.meituan.net/travelcube/dee3645c74ac2580939b18783d3f0d323052.png'])
Z(z[19])
Z([3,'https://p1.meituan.net/travelcube/a5918c1a2e66bfc5ae8db9bda4fa1d212904.png'])
Z([3,'text-sm'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'startDepartureTimeStr']],[[6],[[7],[3,'item']],[3,'lastDepartureTimeStr']]])
Z([3,'clickTip'])
Z(z[6])
Z([[7],[3,'index']])
Z(z[7])
Z([3,'4'])
Z(z[8])
Z([3,'hav-popup'])
Z([3,'https://p0.meituan.net/travelcube/3b842f1a97553ec94c3830f5ef7efc331888.png'])
Z(z[38])
Z([3,'https://p0.meituan.net/travelcube/6fc152c5d24cb3f44b09a1695b42d5131852.png'])
Z([[6],[[7],[3,'item']],[3,'runTimeStr']])
Z(z[32])
Z([3,'run-time-str vertical-middle'])
Z(z[34])
Z(z[7])
Z([3,'2'])
Z(z[8])
Z(z[38])
Z(z[39])
Z(z[38])
Z(z[41])
Z([3,'item-info'])
Z([3,'line'])
Z(z[8])
Z([3,'icon-bottom-arrow-line'])
Z([3,'https://p0.meituan.net/travelcube/cbe5557fa0e5dc7cdb1def52ce03f0ab1904.png'])
Z(z[56])
Z([3,'https://p1.meituan.net/travelcube/e055669434c8c3dc5d66ff2361f105d21961.png'])
Z([[6],[[7],[3,'item']],[3,'isNearStation']])
Z([3,'clickStaionInfo'])
Z([3,'location-icon'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[1,'https://p0.meituan.net/travelcube/eba9f797ae409cbe95daf4015b269077761.png'],[1,'https://p0.meituan.net/travelcube/a616d0efd970fd12bf591d42eefe6b82742.png']])
Z([[6],[[7],[3,'item']],[3,'departureStationInfo']])
Z(z[61])
Z(z[62])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[1,'https://p1.meituan.net/travelcube/e8048342d84d9cd35a6d766a9d3631ef987.png'],[1,'https://p0.meituan.net/travelcube/10a87b9dfb6f84a73d39da96f836ff4e931.png']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'departureStationInfo']],[[6],[[6],[[7],[3,'item']],[3,'departureStationInfo']],[3,'phoneNumber']]])
Z(z[61])
Z(z[62])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[1,'https://p0.meituan.net/travelcube/d77242ed9c998c8fe8e32fec483bd00e776.png'],[1,'https://p0.meituan.net/travelcube/456b66d391e6c22e574c8d23039173d5758.png']])
Z([3,'item-info-text'])
Z(z[8])
Z([3,'icon-bus'])
Z([3,'https://p0.meituan.net/travelcube/1ab337fcc6d2fa297b389ea992f0627f1884.png'])
Z(z[74])
Z([3,'https://p1.meituan.net/travelcube/6198ee2b120a39e021c7d059b29a62b21804.png'])
Z([[6],[[7],[3,'item']],[3,'serviceType']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'activeInfo']],[[6],[[6],[[7],[3,'item']],[3,'activeInfo']],[3,'activeId']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]]])
Z([3,'closeTip'])
Z(z[34])
Z([[7],[3,'nowTipIndex']])
Z([[7],[3,'tipPosition']])
Z([[7],[3,'tipText']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_49=true;
var x=['./bus-miniprogram/pages/list/components/list-normal-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_49_1()
var oJT=_n('view')
_rz(z,oJT,'class',0,e,s,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,1,e,s,gg)){cKT.wxVkey=1
var oLT=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var lMT=_v()
_(oLT,lMT)
if(_oz(z,4,e,s,gg)){lMT.wxVkey=1
var tOT=_mz(z,'view',['catchtap',5,'class',1,'data-item',2],[],e,s,gg)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,8,e,s,gg)){ePT.wxVkey=1
var bQT=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(ePT,bQT)
}
else{ePT.wxVkey=2
var oRT=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(ePT,oRT)
}
ePT.wxXCkey=1
ePT.wxXCkey=3
ePT.wxXCkey=3
_(lMT,tOT)
}
var aNT=_v()
_(oLT,aNT)
if(_oz(z,13,e,s,gg)){aNT.wxVkey=1
}
lMT.wxXCkey=1
lMT.wxXCkey=3
aNT.wxXCkey=1
_(cKT,oLT)
}
else{cKT.wxVkey=2
}
var xST=_n('view')
_rz(z,xST,'class',14,e,s,gg)
var fUT=_n('view')
_rz(z,fUT,'class',15,e,s,gg)
var cVT=_n('view')
var hWT=_v()
_(cVT,hWT)
if(_oz(z,16,e,s,gg)){hWT.wxVkey=1
var oXT=_n('view')
var cYT=_n('p')
_rz(z,cYT,'class',17,e,s,gg)
var oZT=_v()
_(cYT,oZT)
if(_oz(z,18,e,s,gg)){oZT.wxVkey=1
var l1T=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(oZT,l1T)
}
else{oZT.wxVkey=2
var a2T=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(oZT,a2T)
}
oZT.wxXCkey=1
oZT.wxXCkey=3
oZT.wxXCkey=3
_(oXT,cYT)
var t3T=_mz(z,'p',['class',23,'style',1],[],e,s,gg)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,25,e,s,gg)){e4T.wxVkey=1
var b5T=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(e4T,b5T)
}
else{e4T.wxVkey=2
var o6T=_mz(z,'image',['class',28,'src',1],[],e,s,gg)
_(e4T,o6T)
}
e4T.wxXCkey=1
e4T.wxXCkey=3
e4T.wxXCkey=3
_(oXT,t3T)
_(hWT,oXT)
}
else{hWT.wxVkey=2
}
hWT.wxXCkey=1
hWT.wxXCkey=3
_(fUT,cVT)
var x7T=_n('view')
_rz(z,x7T,'class',30,e,s,gg)
var o8T=_v()
_(x7T,o8T)
if(_oz(z,31,e,s,gg)){o8T.wxVkey=1
var f9T=_mz(z,'view',['catchtap',32,'class',1,'data-index',2,'data-item',3,'data-type',4],[],e,s,gg)
var c0T=_v()
_(f9T,c0T)
if(_oz(z,37,e,s,gg)){c0T.wxVkey=1
var hAU=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(c0T,hAU)
}
else{c0T.wxVkey=2
var oBU=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(c0T,oBU)
}
c0T.wxXCkey=1
c0T.wxXCkey=3
c0T.wxXCkey=3
_(o8T,f9T)
}
else if(_oz(z,42,e,s,gg)){o8T.wxVkey=2
var cCU=_mz(z,'view',['catchtap',43,'class',1,'data-index',2,'data-item',3,'data-type',4],[],e,s,gg)
var oDU=_v()
_(cCU,oDU)
if(_oz(z,48,e,s,gg)){oDU.wxVkey=1
var lEU=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(oDU,lEU)
}
else{oDU.wxVkey=2
var aFU=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(oDU,aFU)
}
oDU.wxXCkey=1
oDU.wxXCkey=3
oDU.wxXCkey=3
_(o8T,cCU)
}
o8T.wxXCkey=1
o8T.wxXCkey=3
o8T.wxXCkey=3
_(fUT,x7T)
_(xST,fUT)
var tGU=_n('view')
_rz(z,tGU,'class',53,e,s,gg)
var eHU=_n('view')
_rz(z,eHU,'class',54,e,s,gg)
var bIU=_v()
_(eHU,bIU)
if(_oz(z,55,e,s,gg)){bIU.wxVkey=1
var oJU=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
_(bIU,oJU)
}
else{bIU.wxVkey=2
var xKU=_mz(z,'image',['class',58,'src',1],[],e,s,gg)
_(bIU,xKU)
}
var oLU=_n('p')
var fMU=_v()
_(oLU,fMU)
if(_oz(z,60,e,s,gg)){fMU.wxVkey=1
var hOU=_mz(z,'image',['catchtap',61,'class',1,'src',2],[],e,s,gg)
_(fMU,hOU)
}
else if(_oz(z,64,e,s,gg)){fMU.wxVkey=2
var oPU=_mz(z,'image',['catchtap',65,'class',1,'src',2],[],e,s,gg)
_(fMU,oPU)
}
var cNU=_v()
_(oLU,cNU)
if(_oz(z,68,e,s,gg)){cNU.wxVkey=1
var cQU=_mz(z,'image',['catchtap',69,'class',1,'src',2],[],e,s,gg)
_(cNU,cQU)
}
fMU.wxXCkey=1
fMU.wxXCkey=3
fMU.wxXCkey=3
cNU.wxXCkey=1
cNU.wxXCkey=3
_(eHU,oLU)
bIU.wxXCkey=1
bIU.wxXCkey=3
bIU.wxXCkey=3
_(tGU,eHU)
var oRU=_n('view')
_rz(z,oRU,'class',72,e,s,gg)
var lSU=_v()
_(oRU,lSU)
if(_oz(z,73,e,s,gg)){lSU.wxVkey=1
var tUU=_mz(z,'image',['class',74,'src',1],[],e,s,gg)
_(lSU,tUU)
}
else{lSU.wxVkey=2
var eVU=_mz(z,'image',['class',76,'src',1],[],e,s,gg)
_(lSU,eVU)
}
var aTU=_v()
_(oRU,aTU)
if(_oz(z,78,e,s,gg)){aTU.wxVkey=1
}
lSU.wxXCkey=1
lSU.wxXCkey=3
lSU.wxXCkey=3
aTU.wxXCkey=1
_(tGU,oRU)
_(xST,tGU)
var oTT=_v()
_(xST,oTT)
if(_oz(z,79,e,s,gg)){oTT.wxVkey=1
}
var bWU=_mz(z,'tip',['bind:closeTip',80,'index',1,'nowIndex',2,'position',3,'text',4],[],e,s,gg)
_(xST,bWU)
oTT.wxXCkey=1
_(oJT,xST)
cKT.wxXCkey=1
cKT.wxXCkey=3
_(r,oJT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-normal-item/index.wxml'] = [$gwx72_XC_49, './bus-miniprogram/pages/list/components/list-normal-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-normal-item/index.wxml'] = $gwx72_XC_49( './bus-miniprogram/pages/list/components/list-normal-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-normal-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-normal-item/index.js";define("bus-miniprogram/pages/list/components/list-normal-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../../../common/lx")),r=require("../../../../config/business"),a=require("../../../../common/route"),n=require("../../../../utils/tools"),c=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),o=getApp();Component({properties:{item:{type:Object,value:{}},index:{type:Number,value:-1},nowTipIndex:{type:Number,value:-1},scheduleTypeMap:{type:Object,value:{}}},data:{tipText:"",tipPosition:{top:"0rpx",left:"0rpx",textAlign:"left"},busStatusArr:r.BUD_STATUS_ARR},methods:{getRunTimeStrWidth:function(){var t=this;return new Promise((function(e,i){var r=t.createSelectorQuery();r?r.selectAll(".run-time-str").boundingClientRect((function(t){t&&t.length>0?e(t[0]&&t[0].width):i()})).exec():i()}))},clickTip:function(t){var e=this,r=t.currentTarget&&t.currentTarget.dataset||{},a=r.item,c=void 0===a?{}:a,p=r.type,s=r.index;if(2===c.displayStatus){var u=this.data.nowTipIndex,l=c.scheduleTips?54:c.scheduleTypeText?48:30,d=o.globalData.pixelRatio,f=void 0===d?n.pixelRatioBack:d,h="";switch(c.isNearStation&&c.isOrderHistory?h="经常购买,离我最近":c.isNearStation?h="离我最近":c.isOrderHistory&&(h="经常购买"),Number(p)){case 2:i.default.trafficModuleClick("b_traffic_lhmi54zn_mc",{bus_type:c.scheduleTypeTextAll,car_type:c.coachType,expected_duration:c.runTimeStr,label_type:h,service_type:c.serviceType,ticket_sku_count:c.remainTicket}),this.getRunTimeStrWidth().then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:52;e.setData({tipText:"耗时仅供参考，受天气、运行路线以及路况等影响，以实际运营时间为准",tipPosition:{top:"".concat(l+146,"rpx"),left:"".concat((t-10)*f,"rpx"),textAlign:"left"}}),e.handleTip(u,s)})).catch((function(){e.setData({tipText:"耗时仅供参考，受天气、运行路线以及路况等影响，以实际运营时间为准",tipPosition:{top:"".concat(l+146,"rpx"),left:"".concat(52*f,"rpx"),textAlign:"left"}}),e.handleTip(u,s)}));break;default:this.setData({tipText:"该班次在车站营运时间内滚动发车",tipPosition:{top:"".concat(l+146,"rpx"),left:"90rpx",textAlign:"left"}}),this.handleTip(u,s)}}},handleTip:function(t,e){t===e?this.closeTip():this.triggerEvent("setNowTipIndex",e)},closeTip:function(){this.triggerEvent("setNowTipIndex",-1)},clickScheduleType:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).item;this.triggerEvent("setActiveScheduleItem",e)},clickStaionInfo:function(){var t=this.data.item||{},r=t.displayStatus,n=t.departureStationInfo,o=t.arrivalStationInfo;2===r&&(i.default.trafficModuleClick("b_traffic_w3rh2gz5_mc"),c.setStorageSync("/bus/current-bus",e({},this.data.item)),(0,a.goStationPage)(n,o))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-normal-item/index.js'});require("bus-miniprogram/pages/list/components/list-normal-item/index.js");$gwx72_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_50 || [];
function gz$gwx72_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reserve-image'])
Z([3,'https://p0.meituan.net/travelcube/39fec7b101856ceb8d5c0a906e9c73772536.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_50=true;
var x=['./bus-miniprogram/pages/list/components/list-ticket-reserve/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_50_1()
var xYU=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,xYU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-ticket-reserve/index.wxml'] = [$gwx72_XC_50, './bus-miniprogram/pages/list/components/list-ticket-reserve/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-ticket-reserve/index.wxml'] = $gwx72_XC_50( './bus-miniprogram/pages/list/components/list-ticket-reserve/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-ticket-reserve/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-ticket-reserve/index.js";define("bus-miniprogram/pages/list/components/list-ticket-reserve/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../common/lx"));Component({properties:{},data:{index:""},methods:{reserve:function(){e.default.trafficModuleClick("b_traffic_62pzuhxm_mc"),this.triggerEvent("reserve")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-ticket-reserve/index.js'});require("bus-miniprogram/pages/list/components/list-ticket-reserve/index.js");$gwx72_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_51 || [];
function gz$gwx72_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_51=true;
var x=['./bus-miniprogram/pages/list/components/list-tips-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-tips-item/index.wxml'] = [$gwx72_XC_51, './bus-miniprogram/pages/list/components/list-tips-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-tips-item/index.wxml'] = $gwx72_XC_51( './bus-miniprogram/pages/list/components/list-tips-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-tips-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-tips-item/index.js";define("bus-miniprogram/pages/list/components/list-tips-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{listItem:{type:Object,value:{}}},data:{}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-tips-item/index.js'});require("bus-miniprogram/pages/list/components/list-tips-item/index.js");$gwx72_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_52 || [];
function gz$gwx72_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_52=true;
var x=['./bus-miniprogram/pages/list/components/skeleton-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_52_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/skeleton-item/index.wxml'] = [$gwx72_XC_52, './bus-miniprogram/pages/list/components/skeleton-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/skeleton-item/index.wxml'] = $gwx72_XC_52( './bus-miniprogram/pages/list/components/skeleton-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/skeleton-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/skeleton-item/index.js";define("bus-miniprogram/pages/list/components/skeleton-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/skeleton-item/index.js'});require("bus-miniprogram/pages/list/components/skeleton-item/index.js");$gwx72_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_53 || [];
function gz$gwx72_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'recommendTrainInfo']],[[6],[[7],[3,'recommendTrainInfo']],[3,'fromCityName']]],[[6],[[7],[3,'recommendTrainInfo']],[3,'toCityName']]])
Z([3,'display: flex; align-items: center'])
Z([3,'recommend-image'])
Z([3,'https://p0.meituan.net/travelcube/e6889ad2a38806e72b0ddef89271489e3560.png'])
Z([3,'recommend-title'])
Z([[6],[[7],[3,'recommendTrainInfo']],[3,'fromProvinceShortName']])
Z([[6],[[7],[3,'recommendTrainInfo']],[3,'toProvinceShortName']])
Z([[6],[[7],[3,'recommendTrainInfo']],[3,'desc']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_53=true;
var x=['./bus-miniprogram/pages/list/components/train-recommend-entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_53_1()
var h3U=_v()
_(r,h3U)
if(_oz(z,0,e,s,gg)){h3U.wxVkey=1
var o4U=_n('view')
_rz(z,o4U,'style',1,e,s,gg)
var c5U=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(o4U,c5U)
var o6U=_n('view')
_rz(z,o6U,'class',4,e,s,gg)
var a8U=_n('view')
var t9U=_v()
_(a8U,t9U)
if(_oz(z,5,e,s,gg)){t9U.wxVkey=1
}
var e0U=_v()
_(a8U,e0U)
if(_oz(z,6,e,s,gg)){e0U.wxVkey=1
}
t9U.wxXCkey=1
e0U.wxXCkey=1
_(o6U,a8U)
var l7U=_v()
_(o6U,l7U)
if(_oz(z,7,e,s,gg)){l7U.wxVkey=1
}
l7U.wxXCkey=1
_(o4U,o6U)
_(h3U,o4U)
}
h3U.wxXCkey=1
h3U.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/train-recommend-entry/index.wxml'] = [$gwx72_XC_53, './bus-miniprogram/pages/list/components/train-recommend-entry/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/train-recommend-entry/index.wxml'] = $gwx72_XC_53( './bus-miniprogram/pages/list/components/train-recommend-entry/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/train-recommend-entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/train-recommend-entry/index.js";define("bus-miniprogram/pages/list/components/train-recommend-entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=e(require("../../../../common/lx")),o=require("../../../../common/route"),r=e(require("../../../../config/env")),i=require("../../../../utils/tools"),n=e(require("../../../../utils/util")),c=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{recommendTrainInfo:{type:Object,value:{}},searchCoachInfo:{type:Object,value:{}}},data:{},observers:{"recommendTrainInfo, searchCoachInfo":function(e,a){if(e&&a){var o=e||{},r=o.fromCityName,i=void 0===r?"":r,n=o.toCityName,c=void 0===n?"":n,m=a||{},d=m.departureCityName,s=void 0===d?"":d,f=m.arrivalCityName,_=void 0===f?"":f;if(!i||!c)return;t.default.trafficModuleView("b_traffic_lsk1qd3w_mv",{arrive_name:_,depart_name:s,cross_recommend_arrive_name:c,cross_recommend_depart_name:i})}}},methods:{goToTrainListPage:function(){var e=this.data.recommendTrainInfo||{},m=e.fromCityName,d=void 0===m?"":m,s=e.fromCityCode,f=void 0===s?"":s,_=e.toCityName,u=void 0===_?"":_,l=e.toCityCode,p=void 0===l?"":l,v=e.startDate,C=void 0===v?"":v,b=this.data.searchCoachInfo||{},y=b.departureCityName,g=void 0===y?"":y,h=b.arrivalCityName,q=void 0===h?"":h;if(t.default.trafficTag({buslist_bus:{bid:"b_traffic_lsk1qd3w_mc",arrive_name:q,depart_name:g,cross_recommend_arrive_name:u,cross_recommend_depart_name:d}}),t.default.trafficModuleClick("b_traffic_lsk1qd3w_mc",{arrive_name:q,depart_name:g,cross_recommend_arrive_name:u,cross_recommend_depart_name:d}),r.default.context.isMMP)if("iphone"===i.platform&&n.default.compareVersion(i.systemInfo.appVersion||"12.0.0","12.3.400")<0){var T=c.getStorageSync("/traffic/bus/current-search");c.navigateBackNative({extraData:a(a({},T),{},{startDate:C})}),setTimeout((function(){(0,o.goTrainListPage)("{"+'"fromname":"'.concat(d,'",')+'"fromcode":"'.concat(f,'",')+'"startdate":"'.concat(C,'",')+'"toname":"'.concat(u,'",')+'"tocode":"'.concat(p,'"')+"}")}),500)}else(0,o.goTrainListPage)("{"+'"fromname":"'.concat(d,'",')+'"fromcode":"'.concat(f,'",')+'"startdate":"'.concat(C,'",')+'"toname":"'.concat(u,'",')+'"tocode":"'.concat(p,'"')+"}");else(0,o.goTrainListPage)("start_date=".concat(C,"&")+"to_station_telecode=".concat(p,"&")+"to_station_name=".concat(encodeURIComponent(u),"&")+"from_station_telecode=".concat(f,"&")+"from_station_name=".concat(encodeURIComponent(d),"&")+"trainType=1")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/train-recommend-entry/index.js'});require("bus-miniprogram/pages/list/components/train-recommend-entry/index.js");$gwx72_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_54 || [];
function gz$gwx72_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tabProductListV1']],[[6],[[6],[[7],[3,'item']],[3,'tabProductListV1']],[3,'length']]])
Z([3,'stopPropagation'])
Z([3,'xproduct-group-container'])
Z([a,[3,'height: '],[[7],[3,'containerHeight']],[3,'rpx']])
Z([3,'showDescModal'])
Z([3,'xproduct-group-desc'])
Z([3,'desc'])
Z([[7],[3,'activeProductDescList']])
Z([3,'index'])
Z([3,'produce-desc-icon'])
Z([3,'https://p0.meituan.net/travelcube/9e54886c92a06877f89cc1473f3842521243.png'])
Z([[2,'>'],[[7],[3,'activeProductPrice']],[1,0]])
Z([[6],[[7],[3,'xproductDescModalData']],[3,'isShow']])
Z([3,'closeXproductDesc'])
Z([[7],[3,'xproductDesc']])
Z([[7],[3,'xproductDescModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_54=true;
var x=['./bus-miniprogram/pages/list/components/xproduct-group-tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_54_1()
var oBV=_v()
_(r,oBV)
if(_oz(z,0,e,s,gg)){oBV.wxVkey=1
var oDV=_mz(z,'view',['catchtap',1,'class',1,'style',2],[],e,s,gg)
var cFV=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var hGV=_v()
_(cFV,hGV)
var oHV=function(oJV,cIV,lKV,gg){
var tMV=_mz(z,'image',['class',9,'src',1],[],oJV,cIV,gg)
_(lKV,tMV)
return lKV
}
hGV.wxXCkey=4
_2z(z,7,oHV,e,s,gg,hGV,'desc','index','index')
_(oDV,cFV)
var fEV=_v()
_(oDV,fEV)
if(_oz(z,11,e,s,gg)){fEV.wxVkey=1
}
fEV.wxXCkey=1
_(oBV,oDV)
}
var xCV=_v()
_(r,xCV)
if(_oz(z,12,e,s,gg)){xCV.wxVkey=1
var eNV=_mz(z,'xproduct-desc',['bind:closeXproductDesc',13,'xproductDesc',1,'xproductDescModalData',2],[],e,s,gg)
_(xCV,eNV)
}
oBV.wxXCkey=1
oBV.wxXCkey=3
xCV.wxXCkey=1
xCV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/xproduct-group-tabs/index.wxml'] = [$gwx72_XC_54, './bus-miniprogram/pages/list/components/xproduct-group-tabs/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/xproduct-group-tabs/index.wxml'] = $gwx72_XC_54( './bus-miniprogram/pages/list/components/xproduct-group-tabs/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/xproduct-group-tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/xproduct-group-tabs/index.js";define("bus-miniprogram/pages/list/components/xproduct-group-tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../../../common/lx")),i=require("../../../../config/business");Component({properties:{item:{type:Object,value:{}},index:{type:Number,value:-1},activeTabIndex:{type:Number,value:0}},data:{containerHeight:0,activeTabIndicatorLeft:null,activeTab:"",activeTabTitle:"",activeProductDescList:[],currentTicketPrice:0,activeProductPrice:0,activeProductList:[],activePlace:0,xproductDesc:"",xproductDescModalData:{rightBtnText:"立即使用",modalTitle:"服务说明",isShow:!1,showCloseBtn:!0}},observers:{"item.tabProductListV1":function(t){t&&this.initTab()}},methods:{stopPropagation:function(){},initTab:function(){var t=this,e=this.data,c=e.item,r=void 0===c?{}:c,o=e.activeTabIndex,s=void 0===o?0:o,u=r.tabProductListV1,d=(void 0===u?[]:u)[s]||{};a.default.trafficModuleView("b_traffic_pguvsj3q_mv",{tab_name:d.tabTitle}),this.setData({activeTabIndicatorLeft:33*s,activeTab:s,activeTabTitle:d.tabTitle,activeProductDescList:d.tabText||[],currentTicketPrice:r.ticketPrice,activeProductPrice:d.productPrice||0,activeProductList:d.productList||[],xproductDesc:d.useDesc,activePlace:d.place},(function(){t.setData({containerHeight:i.XPRODUCT_CARD_STYLE.CONTAINER_HEIGHT+i.XPRODUCT_CARD_STYLE.DESC_ITEM_HEIGHT*(d.tabText||[]).length})}))},clickTab:function(t){var e=t.currentTarget&&t.currentTarget.dataset,c=e.group,r=void 0===c?{}:c,o=e.index,s=void 0===o?0:o;a.default.trafficModuleClick("b_traffic_f3zao8te_mc",{tab_name:r.tabTitle}),this.setData({containerHeight:i.XPRODUCT_CARD_STYLE.CONTAINER_HEIGHT+i.XPRODUCT_CARD_STYLE.DESC_ITEM_HEIGHT*(r.tabText||[]).length,activeTabIndicatorLeft:33*s,activeTab:s,activeTabTitle:r.tabTitle,activeProductDescList:r.tabText||[],activeProductPrice:r.productPrice||0,activeProductList:r.productList||[],xproductDesc:r.useDesc,activePlace:r.place}),this.triggerEvent("activeTabChange",s)},clickReserve:function(){a.default.trafficModuleClick("b_traffic_uyujbygv_mc",{tab_name:this.data.activeTabTitle}),this.triggerEvent("reserveXproduct",{value:e(e({},this.data.item),{},{productList:this.data.activeProductList,place:this.data.activePlace})})},showDescModal:function(){a.default.trafficModuleView("b_traffic_5aqdtujj_mv",{tab_name:this.data.activeTabTitle}),this.setData({xproductDescModalData:Object.assign(this.data.xproductDescModalData,{isShow:!0})})},closeXproductDesc:function(){a.default.trafficModuleClick("b_traffic_izcornbx_mc",{tab_name:this.data.activeTabTitle}),this.triggerEvent("reserveXproduct",{value:e(e({},this.data.item),{},{productList:this.data.activeProductList,place:this.data.activePlace})})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/xproduct-group-tabs/index.js'});require("bus-miniprogram/pages/list/components/xproduct-group-tabs/index.js");$gwx72_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_55 || [];
function gz$gwx72_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'list-container fst-root'])
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
Z([3,'clickChangeCity'])
Z([3,'title-content'])
Z(z[2])
Z([3,'back-arrow'])
Z([3,'https://p0.meituan.net/travelcube/6f4517c7b6eb6b4b07558779c51927902210.png'])
Z([3,'city-arrow'])
Z([3,'https://p0.meituan.net/travelcube/529a08f8d6e4b5913352c66b2ebe631a1319.png'])
Z([[2,'!'],[[7],[3,'isFromChangeSchedule']]])
Z([a,[3,'title-arrow '],[[2,'?:'],[[6],[[7],[3,'changeCityModal']],[3,'isShow']],[1,'arrow-rotated'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/4db7420f971332268686b16efc2f3c931113.png'])
Z([[2,'==='],[[7],[3,'view']],[1,'ERROR']])
Z([3,'line-date-box'])
Z([a,[3,'top: '],[[7],[3,'navigationHeightInRpx']],[3,'rpx;']])
Z([[2,'&&'],[[7],[3,'dates']],[[6],[[7],[3,'dates']],[3,'length']]])
Z([3,'changeDate'])
Z([3,'selectDateHanler'])
Z([[7],[3,'dates']])
Z([[7],[3,'navScrollLeft']])
Z([[7],[3,'ulWidth']])
Z([[2,'&&'],[[2,'!'],[[2,'&&'],[[7],[3,'dates']],[[6],[[7],[3,'dates']],[3,'length']]]],[[2,'!=='],[[7],[3,'view']],[1,'ERROR']]])
Z([[2,'!=='],[[7],[3,'view']],[1,'ERROR']])
Z([3,'scroll'])
Z([[7],[3,'currentScheduleId']])
Z([[7],[3,'scrollTop']])
Z([[7],[3,'scrollWithAnimation']])
Z([[7],[3,'canScroll']])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[7],[3,'navigationHeightInRpx']],[1,100]],[3,'rpx)']])
Z([3,'view container-zhanwei'])
Z([3,'closeTips'])
Z([3,'setCurrentTip'])
Z([3,'setTipsModalData'])
Z([3,'setTipsData'])
Z([3,'showEdidemicPolicyModal'])
Z([1,true])
Z([[7],[3,'tipsInfo']])
Z([[2,'!=='],[[7],[3,'view']],[1,'LOADING']])
Z([3,'margin-top: 18rpx'])
Z([[2,'!'],[[7],[3,'hasSales']]])
Z([3,'refreshList'])
Z([3,'reserveRoute'])
Z([3,'saleRemind'])
Z([[6],[[7],[3,'backUpList']],[3,'length']])
Z([[7],[3,'sceneNote']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasSales']]],[[2,'!'],[[7],[3,'showRouteReserve']]]],[[6],[[7],[3,'backUpList']],[3,'length']]])
Z([[7],[3,'backUpList']])
Z(z[18])
Z([[2,'&&'],[[7],[3,'neighborRouteList']],[[6],[[7],[3,'neighborRouteList']],[3,'length']]])
Z([3,'changeRoute'])
Z([[7],[3,'neighborRouteList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasSales']]],[[7],[3,'showCross']]])
Z([3,'fstIgnored'])
Z([[7],[3,'recommendTrainInfo']])
Z([[7],[3,'cityData']])
Z([[7],[3,'activeProductTabIndex']])
Z([[7],[3,'activeScheduleIndex']])
Z([3,'activeProductTabChange'])
Z([3,'clickListItem'])
Z([3,'clickTip'])
Z([3,'getBusItemHeight'])
Z([3,'reserveTicket'])
Z([3,'reserveXproduct'])
Z([3,'scheduleFoldChanged'])
Z([3,'setActiveScheduleItem'])
Z([3,'setClickItemOffsetTop'])
Z([[7],[3,'busList']])
Z([[7],[3,'isScheduleFold']])
Z([[7],[3,'scheduleTypeMap']])
Z([[2,'==='],[[7],[3,'view']],[1,'LOADING']])
Z([[7],[3,'skeletonArr']])
Z([[2,'&&'],[[7],[3,'changeCityModal']],[[6],[[7],[3,'changeCityModal']],[3,'isShow']]])
Z([3,'hideModalHandler'])
Z([3,'handleChangeCity'])
Z([[7],[3,'dateRange']])
Z(z[56])
Z([[7],[3,'changeCityModal']])
Z([[7],[3,'startDate']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'view']],[1,'NOTHING']],[[2,'!=='],[[7],[3,'view']],[1,'LOADING']]])
Z([3,'handleBottomBar'])
Z([[7],[3,'bottomBarData']])
Z([[2,'&&'],[[7],[3,'filterModalData']],[[6],[[7],[3,'filterModalData']],[3,'isShow']]])
Z([3,'showFilterModal'])
Z([3,'confirmFilterData'])
Z([[7],[3,'filterData']])
Z([[7],[3,'filterModalData']])
Z([[2,'&&'],[[7],[3,'notificationModalData']],[[6],[[7],[3,'notificationModalData']],[3,'isShow']]])
Z([3,'openSetting'])
Z([[7],[3,'notificationModalData']])
Z([[2,'&&'],[[7],[3,'tipsModalData']],[[6],[[7],[3,'tipsModalData']],[3,'isShow']]])
Z([3,'onRequestLx'])
Z([[7],[3,'tipsModalData']])
Z([[7],[3,'showNoticeTips']])
Z([[7],[3,'showVoucherTips']])
Z([[2,'>'],[[6],[[7],[3,'iconJumpList']],[3,'length']],[1,0]])
Z([3,'tip'])
Z([[7],[3,'iconJumpList']])
Z([3,'index'])
Z([3,'clickJumpTips'])
Z([3,'image'])
Z([[6],[[7],[3,'tip']],[3,'linkUrl']])
Z([[6],[[7],[3,'tip']],[3,'id']])
Z([[6],[[7],[3,'tip']],[3,'iconUrl']])
Z([[7],[3,'isShowCouponDialog']])
Z([3,'closeDialog'])
Z(z[106])
Z(z[105])
Z([1,false])
Z(z[106])
Z([[7],[3,'issueCouponInfo']])
Z([[2,'&&'],[[7],[3,'changeScheduleModalData']],[[6],[[7],[3,'changeScheduleModalData']],[3,'isShow']]])
Z([3,'createChangeScheduleOrder'])
Z([[7],[3,'changeFee']])
Z([[7],[3,'changeScheduleModalData']])
Z([[7],[3,'insuranceText']])
Z([[7],[3,'ticketCount']])
Z([[2,'&&'],[[7],[3,'changeScheduleFailModalData']],[[6],[[7],[3,'changeScheduleFailModalData']],[3,'isShow']]])
Z(z[2])
Z([[7],[3,'changeScheduleFailMessage']])
Z([[7],[3,'changeScheduleFailModalData']])
Z([[7],[3,'departureStationNumber']])
Z([[2,'&&'],[[7],[3,'scheduleTypeModalData']],[[6],[[7],[3,'scheduleTypeModalData']],[3,'isShow']]])
Z([3,'confirmScheduleType'])
Z(z[66])
Z([[7],[3,'currentActiveSchedule']])
Z(z[70])
Z([[7],[3,'scheduleTypeModalData']])
Z([[2,'&&'],[[7],[3,'epidemicPolicyModalData']],[[6],[[7],[3,'epidemicPolicyModalData']],[3,'isShow']]])
Z([3,'closePolicyModal'])
Z([[7],[3,'epidemicPolicyInfo']])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'epidemicPolicyTabIndex']]])
Z([[7],[3,'epidemicPolicyTabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_55=true;
var x=['./bus-miniprogram/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_55_1()
var oPV=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var o4V=_mz(z,'custom-navigation',['bind:navigateBack',2,'headerData',1],[],e,s,gg)
var x5V=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var f7V=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(x5V,f7V)
var c8V=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(x5V,c8V)
var o6V=_v()
_(x5V,o6V)
if(_oz(z,11,e,s,gg)){o6V.wxVkey=1
var h9V=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(o6V,h9V)
}
o6V.wxXCkey=1
o6V.wxXCkey=3
_(o4V,x5V)
_(oPV,o4V)
var xQV=_v()
_(oPV,xQV)
if(_oz(z,14,e,s,gg)){xQV.wxVkey=1
var o0V=_n('no-data')
_(xQV,o0V)
}
var cAW=_mz(z,'view',['class',15,'style',1],[],e,s,gg)
var oBW=_v()
_(cAW,oBW)
if(_oz(z,17,e,s,gg)){oBW.wxVkey=1
var aDW=_mz(z,'line-date',['bind:changeDate',18,'bind:selectDateHanler',1,'dates',2,'navScrollLeft',3,'ulWidth',4],[],e,s,gg)
_(oBW,aDW)
}
var lCW=_v()
_(cAW,lCW)
if(_oz(z,23,e,s,gg)){lCW.wxVkey=1
}
oBW.wxXCkey=1
oBW.wxXCkey=3
lCW.wxXCkey=1
_(oPV,cAW)
var oRV=_v()
_(oPV,oRV)
if(_oz(z,24,e,s,gg)){oRV.wxVkey=1
var tEW=_mz(z,'scroll-view',['bindscroll',25,'scrollIntoView',1,'scrollTop',2,'scrollWithAnimation',3,'scrollY',4,'style',5],[],e,s,gg)
var eFW=_n('view')
_rz(z,eFW,'class',31,e,s,gg)
var xIW=_mz(z,'niche',['bind:closeTips',32,'bind:setCurrentTip',1,'bind:setModalData',2,'bind:setTipsData',3,'bind:showEdidemicPolicyModal',4,'isList',5,'tipsInfo',6],[],e,s,gg)
_(eFW,xIW)
var bGW=_v()
_(eFW,bGW)
if(_oz(z,39,e,s,gg)){bGW.wxVkey=1
var oJW=_n('view')
_rz(z,oJW,'style',40,e,s,gg)
var fKW=_v()
_(oJW,fKW)
if(_oz(z,41,e,s,gg)){fKW.wxVkey=1
var cOW=_mz(z,'list-no-data',['bind:refreshList',42,'bind:reserveRoute',1,'bind:saleRemind',2,'hasBackUp',3,'sceneNote',4],[],e,s,gg)
_(fKW,cOW)
}
var cLW=_v()
_(oJW,cLW)
if(_oz(z,47,e,s,gg)){cLW.wxVkey=1
var oPW=_mz(z,'list-back-up',['backUpList',48,'bind:changeDate',1],[],e,s,gg)
_(cLW,oPW)
}
var hMW=_v()
_(oJW,hMW)
if(_oz(z,50,e,s,gg)){hMW.wxVkey=1
var lQW=_mz(z,'list-neighbor-route',['bind:changeRoute',51,'neighborRouteList',1],[],e,s,gg)
_(hMW,lQW)
}
var oNW=_v()
_(oJW,oNW)
if(_oz(z,53,e,s,gg)){oNW.wxVkey=1
var aRW=_mz(z,'train-recommend-entry',['class',54,'recommendTrainInfo',1,'searchCoachInfo',2],[],e,s,gg)
_(oNW,aRW)
}
var tSW=_mz(z,'list-item',['activeProductTabIndex',57,'activeScheduleIndex',1,'bind:activeProductTabChange',2,'bind:clickItem',3,'bind:clickTip',4,'bind:getItemHeight',5,'bind:reserveTicket',6,'bind:reserveXproduct',7,'bind:scheduleFoldChanged',8,'bind:setActiveScheduleItem',9,'bind:setClickItemOffsetTop',10,'busList',11,'isScheduleFold',12,'scheduleTypeMap',13],[],e,s,gg)
_(oJW,tSW)
fKW.wxXCkey=1
fKW.wxXCkey=3
cLW.wxXCkey=1
cLW.wxXCkey=3
hMW.wxXCkey=1
hMW.wxXCkey=3
oNW.wxXCkey=1
oNW.wxXCkey=3
_(bGW,oJW)
}
var oHW=_v()
_(eFW,oHW)
if(_oz(z,71,e,s,gg)){oHW.wxVkey=1
var eTW=_v()
_(oHW,eTW)
var bUW=function(xWW,oVW,oXW,gg){
var cZW=_n('skeleton-item')
_(oXW,cZW)
return oXW
}
eTW.wxXCkey=4
_2z(z,72,bUW,e,s,gg,eTW,'item','index','')
}
bGW.wxXCkey=1
bGW.wxXCkey=3
oHW.wxXCkey=1
oHW.wxXCkey=3
_(tEW,eFW)
_(oRV,tEW)
}
var fSV=_v()
_(oPV,fSV)
if(_oz(z,73,e,s,gg)){fSV.wxVkey=1
var h1W=_mz(z,'top-modal',['bind:hideModalHandler',74,'bind:leftbtnhandler',1,'calendarRange',2,'cityData',3,'modalData',4,'selectDate',5],[],e,s,gg)
_(fSV,h1W)
}
var cTV=_v()
_(oPV,cTV)
if(_oz(z,80,e,s,gg)){cTV.wxVkey=1
var o2W=_mz(z,'bottom-bar',['bind:handleBottomBar',81,'bottomBarData',1],[],e,s,gg)
_(cTV,o2W)
}
var hUV=_v()
_(oPV,hUV)
if(_oz(z,83,e,s,gg)){hUV.wxVkey=1
var c3W=_mz(z,'filter',['bind:closeFilterModal',84,'bind:confirmFilterData',1,'filterData',2,'filterModalData',3],[],e,s,gg)
_(hUV,c3W)
}
var oVV=_v()
_(oPV,oVV)
if(_oz(z,88,e,s,gg)){oVV.wxVkey=1
var o4W=_mz(z,'half-modal',['bind:rightbtnhandler',89,'modalData',1],[],e,s,gg)
_(oVV,o4W)
}
var cWV=_v()
_(oPV,cWV)
if(_oz(z,91,e,s,gg)){cWV.wxVkey=1
var l5W=_mz(z,'half-modal',['bind:onRequestLx',92,'modalData',1],[],e,s,gg)
var a6W=_v()
_(l5W,a6W)
if(_oz(z,94,e,s,gg)){a6W.wxVkey=1
}
var t7W=_v()
_(l5W,t7W)
if(_oz(z,95,e,s,gg)){t7W.wxVkey=1
}
a6W.wxXCkey=1
t7W.wxXCkey=1
_(cWV,l5W)
}
var oXV=_v()
_(oPV,oXV)
if(_oz(z,96,e,s,gg)){oXV.wxVkey=1
var e8W=_v()
_(oXV,e8W)
var b9W=function(xAX,o0W,oBX,gg){
var cDX=_mz(z,'image',['bindtap',100,'class',1,'data-content',2,'data-id',3,'src',4],[],xAX,o0W,gg)
_(oBX,cDX)
return oBX
}
e8W.wxXCkey=4
_2z(z,98,b9W,e,s,gg,e8W,'tip','index','index')
}
var lYV=_v()
_(oPV,lYV)
if(_oz(z,105,e,s,gg)){lYV.wxVkey=1
var hEX=_mz(z,'voucher-dialog',['bind:closeDialog',106,'bind:receiveCoupon',1,'isShow',2,'isShowCouponBtn',3],[],e,s,gg)
var oFX=_mz(z,'coupon-content',['bind:receiveCoupon',110,'couponInfo',1],[],e,s,gg)
_(hEX,oFX)
_(lYV,hEX)
}
var aZV=_v()
_(oPV,aZV)
if(_oz(z,112,e,s,gg)){aZV.wxVkey=1
var cGX=_mz(z,'change-schedule-modal',['bind:createChangeScheduleOrder',113,'changeFee',1,'changeScheduleModalData',2,'insuranceText',3,'ticketCount',4],[],e,s,gg)
_(aZV,cGX)
}
var t1V=_v()
_(oPV,t1V)
if(_oz(z,118,e,s,gg)){t1V.wxVkey=1
var oHX=_mz(z,'change-schedule-fail-modal',['bind:changeScheduleFailModalConfirm',119,'changeScheduleFailMessage',1,'changeScheduleFailModalData',2,'departureStationNumber',3],[],e,s,gg)
_(t1V,oHX)
}
var e2V=_v()
_(oPV,e2V)
if(_oz(z,123,e,s,gg)){e2V.wxVkey=1
var lIX=_mz(z,'schedule-type-modal',['bind:confirmScheduleType',124,'bind:setActiveScheduleItem',1,'item',2,'scheduleTypeMap',3,'scheduleTypeModalData',4],[],e,s,gg)
_(e2V,lIX)
}
var b3V=_v()
_(oPV,b3V)
if(_oz(z,129,e,s,gg)){b3V.wxVkey=1
var aJX=_mz(z,'epidemic-policy-notice',['bind:closePolicyModal',130,'epidemicPolicyInfo',1,'epidemicPolicyModalData',2,'scrollView',3,'tabIndex',4],[],e,s,gg)
_(b3V,aJX)
}
xQV.wxXCkey=1
xQV.wxXCkey=3
oRV.wxXCkey=1
oRV.wxXCkey=3
fSV.wxXCkey=1
fSV.wxXCkey=3
cTV.wxXCkey=1
cTV.wxXCkey=3
hUV.wxXCkey=1
hUV.wxXCkey=3
oVV.wxXCkey=1
oVV.wxXCkey=3
cWV.wxXCkey=1
cWV.wxXCkey=3
oXV.wxXCkey=1
oXV.wxXCkey=3
lYV.wxXCkey=1
lYV.wxXCkey=3
aZV.wxXCkey=1
aZV.wxXCkey=3
t1V.wxXCkey=1
t1V.wxXCkey=3
e2V.wxXCkey=1
e2V.wxXCkey=3
b3V.wxXCkey=1
b3V.wxXCkey=3
_(r,oPV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_55";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/index.wxml'] = [$gwx72_XC_55, './bus-miniprogram/pages/list/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/index.wxml'] = $gwx72_XC_55( './bus-miniprogram/pages/list/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/index.js";define("bus-miniprogram/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,i=require("../../../@babel/runtime/helpers/objectWithoutProperties"),r=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),c=e(require("./list-api")),d=e(require("../../../npm/date-fns/format/index.js")),u=e(require("../../../npm/date-fns/add_days/index.js")),l=e(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),h=a(require("../../../npm/@mtfe/mt-weapp-city/index.js")),f=require("../../common/account"),p=require("../../common/route"),m=require("../../config/project"),y=e(require("../../common/request/qs")),D=e(require("../../common/lx")),S=require("../../utils/tools"),g=a(require("../../utils/util")),v=e(require("./js/filter-config")),C=e(require("./js/sort")),T=e(require("./js/compatible-wx-mmp")),_=e(require("../../utils/page")),b=require("../../config/business"),w=require("../../../npm/@dp/owl-wxapp/es6/index.js"),N=require("../../common/pay"),R=e(require("../../common/subscribeMessage")),E=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),I=e(require("../../config/env")),x=["startDate"],M=["startDate"],L=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),k=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,P=/iOS\s/.test(S.systemInfo.system||"")?"iphone":"android",A=!0,V=null,O=getApp(),q=O.globalData.pixelRatio,j=void 0===q?S.pixelRatioBack:q;(0,_.default)(Object.assign({data:{platform:P,skeletonArr:Array(7).fill(0),isScheduleFold:!0,currentCity:null,view:"LOADING",urlParams:null,cityData:{departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:""},departureDateStr:"",startDate:"",busList:[],activeScheduleIndex:-1,activeProductTabIndex:0,currentScheduleId:null,wxScrollTop:0,scrollWithAnimation:!0,dateRange:30,dates:[],nowDate:"",activateIndex:0,ulWidth:"2700rpx",navScrollLeft:0,hasSales:!1,showRouteReserve:0,showSaleRemind:0,canSaleDate:"",showTicketReserve:!1,backUpList:[],notificationModalData:{modalTitle:"美团汽车票温馨提示",isShow:!1,showCloseBtn:!0,leftBtnText:"以后再说",rightBtnText:"去打开"},mapStationList:null,changeCityModal:{leftBtnText:"确定",modalTitle:"切换城市",isShow:!1,isTips:!0},headerData:{showTitle:!1,title:"车次列表",isShowLeftArrow:!1,theme:"#fff",customBack:!0},navigationHeightInRpx:(0,S.getNavigationHeight)().navigationHeight*j,scrollHidden:!1,busItemHeight:"",isIPX:g.default.isIphoneX(),bottomBarData:[{text:"筛选",icon:"https://p0.meituan.net/travelcube/3b339cbd0bedd18056706ae45976508d1987.png",selected:!1},{text:"地图筛选",icon:"https://p0.meituan.net/travelcube/72d860188a2404fd8c293fe65ef89e8f3913.png",selected:!1},{text:"出发早-晚",icon:"https://p1.meituan.net/travelcube/035e0ab5319d0a3e1adcaa34379a19ee1000.png",icon_checked:"https://p0.meituan.net/travelcube/95ed485b35626a793123f0e77351866e1030.png",selected:!1}],filterModalData:{modalTitle:"筛选条件",isShow:!1,showCloseBtn:!0,leftBtnText:"取消",rightBtnText:"确定",isCatchClose:!0},filterData:v.default,busData:null,isFirstClick:!0,firstOnloadListData:!0,isShowCouponDialog:!1,issueCouponInfo:null,isShowTips:!1,iconJumpList:[],pageFrom:"",tipsInfo:null,tipsModalData:{rightBtnText:"确认",modalTitle:"美团汽车票温馨提示",isShow:!1,isTips:!0,isNeedReqLx:!0},tipModalcontext:"",showNoticeTips:!1,showVoucherTips:!1,tipsCouponRemind:null,currentTip:null,sceneNote:null,scheduleTypeMap:null,scheduleStatusMap:null,scrollTop:0,canScroll:!0,orderId:null,isFromChangeSchedule:!1,changeScheduleModalData:{modalTitle:"改签",isShow:!1,showCloseBtn:!0,leftBtnText:"取消",rightBtnText:"确认改签"},ticketCount:1,changeFee:0,insuranceText:"",changeMtScheduleNo:null,changeScheduleFailModalData:{modalTitle:"美团汽车票温馨提示",isShow:!1,showCloseBtn:!0,rightBtnText:"我知道了"},changeScheduleFailMessage:"",departureStationNumber:"",scheduleTypeModalData:{modalTitle:"",isShow:!1,showCloseBtn:!0,rightBtnText:"我知道了"},currentActiveSchedule:null,epidemicPolicyModalData:{isShow:!1,isNeedReqLx:!0,showCloseBtn:!0,hideBottomBtn:!0,slotStyle:"margin-bottom: 0; overflow-y: hidden; max-height: 70vh; padding-bottom: ".concat(g.default.isIphoneX()?"92rpx":"24rpx")},epidemicPolicyTabIndex:0,epidemicPolicyInfo:null,currentLocationLat:0,currentLocationLng:0,showCross:!1,recommendTrainInfo:{fromCityName:"",fromCityCode:"",fromProvinceShortName:"",toCityName:"",toCityCode:"",toProvinceShortName:"",startDate:"",desc:""}},onResize:function(t){O.globalData.windowWidth=t.size.windowWidth,O.globalData.windowHeight=t.size.windowHeight,O.globalData.pixelRatio=750/(t.size.windowWidth||375),j=O.globalData.pixelRatio||S.pixelRatioBack,this.setData({navigationHeightInRpx:(0,S.getNavigationHeight)().navigationHeight*j})},onLoad:(t=s(n().mark((function t(e){var a,i,r,o,s,c,d=this;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.getCurrentLocation(),a=e.orderId,i=e.isFromChangeSchedule,r={departureCityName:decodeURIComponent(e.departureCityName||"成都"),departureCityCode:e.departureCityCode||"",departureStationName:decodeURIComponent(e.departureStationName||""),departureStationCode:e.departureStationCode||"",arrivalCityName:decodeURIComponent(e.arrivalCityName||"巴中"),arrivalCityCode:e.arrivalCityCode||"",arrivalStationName:decodeURIComponent(e.arrivalStationName||""),arrivalStationCode:e.arrivalStationCode||""},o=this.getStartDate(e),this.setData({orderId:a,isFromChangeSchedule:i,nowDate:new Date,urlParams:e,cityData:r,startDate:o,pageFrom:"search"===e.previouspage||"native"===e.pageSource||"native"===e.pagesource}),this.setActivateIndex(),L.nextTick((function(){d.initData()})),s={city:{cityName:r.departureCityName,cityCode:r.departureCityCode},station:{stationName:r.departureStationName,stationCode:r.departureStationCode},displayName:r.departureStationName||r.departureCityName},c={city:{cityName:r.arrivalCityName,cityCode:r.arrivalCityCode},station:{stationName:r.arrivalStationName,stationCode:r.arrivalStationCode},displayName:r.arrivalStationName||r.arrivalCityName},this.setHistoryList(b.SEARCH_FROM,s),this.setHistoryList(b.SEARCH_TO,c);case 12:case"end":return t.stop()}}),t,this)}))),function(e){return t.apply(this,arguments)}),onShow:function(){E.default.on("modalShowChange",this.modalShowChange),L.removeStorageSync("/bus/start-date");var t=L.getStorageSync("date.bus").chosenStart||"";t&&t.dateStr!==this.data.startDate&&(this.setData({startDate:t.dateStr}),this.setActivateIndex(),this.initData(),L.setStorageSync("/bus/start-date",t.dateStr)),A||"buy"!==this.data.pageFrom?A=!1:this.initData(),this.setData({pageFrom:""}),D.default.trafficPageView("buslist_bus",{custom:{depart_name:this.data.cityData&&this.data.cityData.departureCityName,depart_time:this.data.startDate,arrive_name:this.data.cityData&&this.data.cityData.arrivalCityName}})},onHide:function(){E.default.off("modalShowChange",this.modalShowChange)},getCurrentLocation:function(){var t=this;h.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:b.TokenScene.LIST_PAGE_GET_LAT_LNG}}).then((function(e){var a=e||{},i=a.lat,r=a.lng;t.setData({currentLocationLat:i,currentLocationLng:r})})).catch((function(){}))},modalShowChange:function(t){this.setData({canScroll:!t})},onShareAppMessage:function(){D.default.trafficModuleClick("b_traffic_b68i07y0_mc");var t=o(o({},this.data.cityData),{},{startDate:this.data.startDate});return{title:"我正在用美团预订汽车票",path:"".concat(m.LIST_URL,"?").concat(y.default.stringify(t))}},getBusItemHeight:function(t){var e=t&&t.detail&&t.detail.height;this.setData({busItemHeight:e})},scroll:function(t){var e=t.detail,a=e.scrollTop,i=e.deltaY,r=2*this.data.busItemHeight;i<0&&a>r&&!this.data.scrollHidden&&this.setData({scrollHidden:!0}),i>5&&this.data.scrollHidden&&this.setData({scrollHidden:!1})},getStartDate:function(t){var e=L.getStorageSync("/bus/start-date")||"",a=e?new Date(e):new Date,i=t.postponeDay;i&&(a=(0,u.default)(new Date,i));var r=t.startDate;return r&&(a=new Date(r)),(!a||a<new Date)&&(a=new Date),(0,d.default)(a,"YYYY-MM-DD")},getIntervalDate:function(t){return new Date((new Date).getTime()+24*t*60*60*1e3)},getTopTip:function(t){return["周日","周一","周二","周三","周四","周五","周六"][(0,d.default)(t,"d")]},getDay:function(t,e){return 0===(0,l.default)(t,this.data.nowDate)?"今天":e===this.data.activateIndex?(0,d.default)(t,"M-D"):(0,d.default)(t,"D")},getDateList:function(){for(var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:30,e=[],a=0;a<t;a++){var i=this.getIntervalDate(a);e.push({date:String(i),weekDate:this.getTopTip(i),dayDate:(0,d.default)(i,"M-D"),isToday:0===(0,l.default)(i,this.data.nowDate),isActive:this.data.activateIndex===a})}return e},setActivateIndex:function(){this.setData({activateIndex:(0,l.default)(this.data.startDate,this.data.nowDate)})},initEpidemicPolicyModal:function(t){this.setData({epidemicPolicyInfo:t.preventionInfo||{}});var e=this.data.cityData||{},a=e.departureCityName,i=e.arrivalCityName;a&&i&&((0,S.initEpidemicPolicyModalPopUp)(b.EPIDEMIC_POLICY_POP_HISTORY.LIST_PAGE,t,"".concat(a,"-").concat(i))&&this.showEdidemicPolicyModal())},getInitDataParams:function(){var t=this;return s(n().mark((function e(){var a,i,r,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=(0,d.default)(t.data.startDate,"YYYY-MM-DD"),L.setStorageSync("/traffic/bus/current-search",o(o({},t.data.cityData),{},{startDate:a})),t.setData({departureDateStr:a}),i=t.data.currentCity||{},t.data.currentCity){e.next=16;break}return r="",e.prev=6,e.next=9,g.default.getSelectedCityInfo(b.TokenScene.LIST_PAGE_SELECT_CITY);case 9:r=e.sent,e.next=14;break;case 12:e.prev=12,e.t0=e.catch(6);case 14:i=r,t.setData({currentCity:r});case 16:return s={departureCity:t.data.cityData&&t.data.cityData.departureCityName,departureCityCode:t.data.cityData&&t.data.cityData.departureCityCode,departureStation:t.data.cityData&&t.data.cityData.departureStationName,arrivalCity:t.data.cityData&&t.data.cityData.arrivalCityName,arrivalCityCode:t.data.cityData&&t.data.cityData.arrivalCityCode,arrivalStation:t.data.cityData&&t.data.cityData.arrivalStationName,departureDateStr:a,mtCityId:String(i&&i.id||"")},e.abrupt("return",s);case 18:case"end":return e.stop()}}),e,null,[[6,12]])})))()},transferCoachCity2MtCity:function(){var t=this;if(this.setData({recommendTrainInfo:null}),!this.data.isFromChangeSchedule){var e=this.data.cityData||{},a=e.departureCityName,i=e.departureCityCode,r=e.arrivalCityName,o=e.arrivalCityCode;i&&o&&c.default.coachCity2MtCity({fromCityCode:i,fromCityName:a,toCityCode:o,toCityName:r}).then((function(e){var a=e||{},i=a.fromMtCityId,r=a.toMtCityId,o=a.fromCoachStandardCityName,n=a.fromOriginCoachStandardCityName,s=a.toCoachStandardCityName,c=a.toOriginCoachStandardCityName,d=a.fromProvinceShortName,u=a.toProvinceShortName;i&&r&&t.getRecommendTrainInfo({fromCityId:i,toCityId:r,fromProvinceShortName:d,toProvinceShortName:u,fromCityName:o,originFromCityName:n,toCityName:s,originToCityName:c})})).catch((function(){t.setData({recommendTrainInfo:null})}))}},getRecommendTrainInfo:function(t){var e=this;return c.default.getRecommendTrainInfo(o(o({},t),{},{startDate:(0,d.default)(this.data.startDate,"YYYY-MM-DD")})).then((function(t){var a=t||{},i=a.fromCityName,r=a.fromCityCode,o=a.fromProvinceShortName,n=a.toCityName,s=a.toCityCode,c=a.toProvinceShortName,d=a.startDate,u=a.desc;e.setData({recommendTrainInfo:{fromCityName:i,fromCityCode:r,fromProvinceShortName:o,toCityName:n,toCityCode:s,toProvinceShortName:c,startDate:d,desc:u}})})).catch((function(){e.setData({recommendTrainInfo:null})}))},initData:function(){var t=this;return s(n().mark((function e(){var a,i,o,s;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.resetActiveScheduleIndex(),t.resetActiveProductTabIndex(),t.transferCoachCity2MtCity(),a=(new Date).getTime(),t.setData({view:"LOADING"}),i=t.data.isFromChangeSchedule,o=i?"bus/list/changeSchedules":"bus/list/schedules",s={},!i){e.next=12;break}s={orderId:t.data.orderId,departureDateStr:t.data.startDate},e.next=15;break;case 12:return e.next=14,t.getInitDataParams();case 14:s=e.sent;case 15:return e.abrupt("return",c.default.getData(i,s).then((function(e){if(e){var i=(new Date).getTime();D.default.trafficModuleView("b_traffic_vkyhk7vd_mv",{loading_time:i-a});var n=e&&e.list||[];n=t.initBusList(n,e.scheduleTypeMap,e.stationList,e.arrStationList,e.orderMtScheduleNo);var s=e&&e.dateRange||30,c=t.getDateList(s+1),d={};e.resourceNiche&&(t.initEpidemicPolicyModal(e.resourceNiche),d.resourceNiche=e.resourceNiche),e.couponRemind&&(d.couponRemind=e.couponRemind);var u=t.getIsShowTips(e);e.hasSales||e.sceneNote||w.owl.error.pushError({sec_category:o,content:e,category:"ajaxError"},!0),j=O.globalData.pixelRatio||S.pixelRatioBack,t.setData(r(r(r(r(r(r(r(r(r({dateRange:s,dates:c,ulWidth:108*c.length+"rpx",navScrollLeft:t.data.activateIndex>=3?108/j*(t.data.activateIndex-3):0,mapStationList:e.stationList,busData:n,hasSales:e.hasSales,showRouteReserve:e.showRouteReserve,showTicketReserve:e.showTicketReserve,showSaleRemind:e.showSaleRemind,canSaleDate:e.canSaleDate,backUpList:e.backUpSchedules,neighborRouteList:e.backUpSchedules2},"filterData.data[0].list",t.getStationList(n,1,t.data.cityData&&t.data.cityData.departureStationName)),"filterData.data[1].list",t.getStationList(n,2,t.data.cityData&&t.data.cityData.arrivalStationName)),"isShowTips",u),"iconJumpList",(e.resourceNiche||{}).iconJumpList||[]),"tipsInfo",d),"sceneNote",e.sceneNote||{keyWordMap:{},note:"服务异常，请刷新页面重试",reserveStatus:0,sceneType:-2}),"scheduleTypeMap",e.scheduleTypeMap),"scheduleStatusMap",e.scheduleStatusMap),"showCross",e.showCross),(function(){t.sortBusList(n),t.data.iconJumpList.length>0&&D.default.trafficModuleView("b_traffic_gjcvkxzp_mv",{exchange_resource_id:t.data.iconJumpList[0].id,message:""}),0!==t.data.showSaleRemind&&D.default.trafficModuleView("b_traffic_hn4pp750_mv",{arrive_city_code:t.data.cityData&&t.data.cityData.arrivalCityCode,bus_date:t.data.departureDateStr,depart_city_code:t.data.cityData&&t.data.cityData.departureCityCode})})),n.length>0&&(D.default.trafficModuleView("b_traffic_3vduzimr_mv",{available_count:n.filter((function(t){return 2===t.displayStatus})).length,count:n.length}),!t.data.isFromChangeSchedule&&t.data.firstOnloadListData&&(t.setData({firstOnloadListData:!1}),t.getVoucher(n)))}else t.setData({view:"ERROR"})})).catch((function(e){t.setData({view:"ERROR"}),L.showToast({title:"加载失败，请重新再试",icon:"none",duration:2e3}),w.owl.error.pushError({sec_category:o,content:e,category:"ajaxError"},!0)})));case 16:case"end":return e.stop()}}),e)})))()},findStationInfo:function(t,e,a){return t&&Array.isArray(t)?t.find((function(t){var i=t||{},r=i.stationName,o=i.stationCode;return r===a&&o===e})):null},initBusList:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:[],o=arguments.length>4?arguments[4]:void 0;return this.setData({isScheduleFold:!0}),t&&t.length?t.map((function(t){var n=t||{},s=n.specialScheduleType,c=void 0===s?"":s,d=n.returnTicketDeadline,u=n.changeOrderDeadline,l=n.departureStation,h=n.departureStationCode,f=n.arrivalStation,p=n.arrivalStationCode,m=(c&&c.split(",")||[]).map((function(t){return a[t]&&a[t].scheduleTypeMsg})),y="";d&&u?y="支持退改":d?y="支持退票":u&&(y="支持改签");var D=e.findStationInfo(i,h,l),S=e.findStationInfo(r,p,f),v=D||{},C=v.latitude,T=v.longitude,_=e.data,b=_.currentLocationLat,w=_.currentLocationLng,N=!1;b&&w&&C&&T&&(N=g.default.distance(b,w,C,T)<=10);return Object.assign({},t,{type:"NORMAL",scheduleTypeText:m.slice(0,2).join("/"),scheduleTypeTextAll:m.join(","),serviceType:y,departureStationInfo:D,arrivalStationInfo:S,isOrderHistory:t.mtScheduleNo===o,isNearStation:N})})):[]},getIsShowTips:function(t){var e=(0,g.filterAbleDate)((t.resourceNiche||{}).tipsPopList||[],"title"),a=(0,g.filterAbleDate)((t.resourceNiche||{}).tipsJumpList||[],"title"),i=(t.couponRemind||{}).singleCouponRemind||null;return e.length||a.length||i},closeTips:function(){this.setData({isShowTips:!1})},getVoucher:function(t){var e=this;return s(n().mark((function a(){var i,r,o,s,d,u,l,f,p,m;return n().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,g.default.getSelectedCityInfo(b.TokenScene.LIST_PAGE_SELECT_CITY);case 3:return i=a.sent,a.next=6,h.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:b.TokenScene.LIST_PAGE_GET_LOCAL_CITY}});case 6:r=a.sent,a.next=12;break;case 9:return a.prev=9,a.t0=a.catch(0),a.abrupt("return");case 12:return o=t.map((function(t){return t&&t.ticketPrice||0})),s=Array.from(new Set(t.map((function(t){return t.agentCode})))),d=s.join(","),u=Math.min.apply(null,o),a.next=18,(0,S.getFingerprint)();case 18:l=a.sent,f=e,p={lowestPrice:u,agentCode:d,entrance:2,locateCityId:r&&r.id,pageCityId:i&&i.id,fingerprint:l},m=function(){c.default.distributeCoupon(p).then((function(t){var e=t&&t.activityInfos&&t.activityInfos.length?t.activityInfos[0]:null;e&&(D.default.trafficModuleView("b_traffic_0g9v5xv1_mv"),f.setData({isShowCouponDialog:!0,issueCouponInfo:e}))}))},setTimeout((function(){m()}),5e3);case 23:case"end":return a.stop()}}),a,null,[[0,9]])})))()},closeDialog:function(t){var e=t.detail;e&&"receive"===e?D.default.trafficModuleClick("b_traffic_7mpvkldf_mc"):D.default.trafficModuleClick("b_traffic_ylzl6det_mc"),this.setData({isShowCouponDialog:!1}),this.initData()},changeRoute:function(t){var e=t.detail,a=e.startDate,r=i(e,x);this.setData({cityData:r,startDate:a}),this.refreshDate(a)},refreshDate:function(t){this.setActivateIndex(),this.initData(),L.setStorageSync("/bus/start-date",(0,d.default)(t,"YYYY-MM-DD"))},refreshList:function(){this.initData()},changeDate:function(t){var e=t.detail.date;this.setStartDate(e)},setStartDate:function(t){var e=this;t&&"LOADING"!==this.data.view&&(this.setData({startDate:(0,d.default)(t,"YYYY-MM-DD"),scrollWithAnimation:!1},(function(){e.setData({scrollTop:0})})),this.refreshDate(t))},selectDateHanler:function(){var t=this;D.default.trafficModuleClick("b_traffic_7ngrg0vv_mc");var e=this.data,a=e.dateRange,i=e.startDate;L.navigateTo({url:m.CALENDAR_URL+"?avaliableDispatchDays=".concat(a,"&startDate=").concat(i,"&completionMonth=true"),events:{onDateSelect:function(e){var a=e.date;t.setStartDate(a)}}}),D.default.trafficModuleView("b_traffic_q7mmi310_mv")},setClickItemOffsetTop:function(t){this.setData({wxScrollTop:t.detail||0})},confirmScheduleType:function(){var t=this;L.nextTick((function(){t.setData({scheduleTypeModalData:Object.assign(t.data.scheduleTypeModalData,{isShow:!1})})}))},clickListItem:function(t){var e=this;this.data.isFirstClick&&this.setData({isFirstClick:!1},(function(){e.clickItem(t)}))},clickItem:function(t){var e=t.detail.value;if(e)return 2!==e.displayStatus?(D.default.trafficModuleView("b_traffic_q9lj1lz0_mv",{error_cause:"该车次为非可购买状态"}),this.data.scheduleStatusMap&&e.displayStatus&&L.showToast({title:this.data.scheduleStatusMap[e.displayStatus]||"该车次为非可购买状态",icon:"none"}),void this.closeDebounce()):void(this.data.isFromChangeSchedule?this.scheduleVerify(e):this.fetchXProductGroup(t));this.closeDebounce()},scheduleVerify:function(t){var e=this;L.showLoading({title:"余票校验中"}),(0,f.checkAccount)().then((function(){e.data.isFromChangeSchedule?e.changeScheduleVerify(t):e.normalScheduleVerify(t)})).catch((function(){L.hideLoading(),e.closeDebounce(),D.default.trafficModuleView("b_traffic_q9lj1lz0_mv",{error_cause:"登录失败"}),L.showToast({title:"请先登录美团",icon:"none",duration:2e3})}))},normalScheduleVerify:function(t){var e=this,a={scheduleNo:t.scheduleNo,departureCity:this.data.cityData&&this.data.cityData.departureCityName,departureStation:this.data.cityData&&this.data.cityData.departureStationName,departureDateStr:this.data.departureDateStr,mtScheduleNo:t.mtScheduleNo};c.default.scheduleVerify(a).then((function(a){if(L.hideLoading(),!a.hasTicket)return L.showToast({title:"该车次不可预订，请重新刷新",icon:"none",duration:2e3}),D.default.trafficModuleView("b_traffic_q9lj1lz0_mv",{error_cause:"余票校验失败"}),e.setData({busList:[]}),void setTimeout((function(){e.initData(),e.closeDebounce()}),1e3);var i="";t.isNearStation&&t.isOrderHistory?i="经常购买,离我最近":t.isNearStation?i="离我最近":t.isOrderHistory&&(i="经常购买"),D.default.trafficTag({buslist_bus:{bid:"b_VjMjS",bus_type:t.scheduleTypeTextAll,car_type:t.coachType,expected_duration:t.runTimeStr,label_type:i,service_type:t.serviceType,ticket_sku_count:t.remainTicket}}),D.default.trafficModuleClick("b_VjMjS",{bus_type:t.scheduleTypeTextAll,car_type:t.coachType,expected_duration:t.runTimeStr,label_type:i,service_type:t.serviceType,ticket_sku_count:t.remainTicket}),L.setStorageSync("/bus/current-bus",o(o({},t),{},{serviceFee:a.serviceFee,departureCityName:t.departureCity,arrivalCityName:t.arrivalCity,returnTicketTimeLimitTip:a.returnTicketTimeLimitTip,canReturnTicket:a.canReturnTicket,ticketPrice:a.ticketPrice||t.ticketPrice,priceChange:a.priceChange||!1,canChangeTicket:a.canChangeTicket,changeTicketTimeLimitTip:a.changeTicketTimeLimitTip,productList:t.productList||[],place:t.place||b.PRODUCT_TAB_ENTRANCE.ENTRANCE_NORMAL}));var r={departureCityName:t.departureCity,arrivalCityName:t.arrivalCity};L.navigateTo({url:"".concat(m.BUY_URL,"?").concat(y.default.stringify(r)),events:{getPageFrom:function(t){e.setData({pageFrom:t})}}}),e.closeDebounce()})).catch((function(t){L.hideLoading(),e.closeDebounce(),w.owl.error.pushError({sec_category:"bus.scheduleVerify",content:t,category:"ajaxError"},!0)}))},changeScheduleVerify:function(t){var e=this,a={mtScheduleNo:t.mtScheduleNo,orderId:this.data.orderId};c.default.changeScheduleVerify(a).then((function(a){if(L.hideLoading(),!a.isScheduleVerify)return L.showToast({title:"该车次不可预订，请重新刷新",icon:"none",duration:2e3}),void setTimeout((function(){e.initData(),e.closeDebounce()}),1e3);e.setData({changeScheduleModalData:Object.assign(e.data.changeScheduleModalData,{isShow:!0}),changeFee:a.changeFee,ticketCount:a.ticketCount,insuranceText:a.insuranceText,changeMtScheduleNo:t.mtScheduleNo}),e.closeDebounce()})).catch((function(t){L.hideLoading(),e.closeDebounce(),w.owl.error.pushError({sec_category:"bus.changeScheduleVerify",content:t,category:"ajaxError"},!0)}))},fetchXProductGroup:function(t){var e=this,a=t.detail,i=a.value,r=a.index;if(this.data.activeScheduleIndex===r&&i.tabProductListV1)this.closeDebounce();else{L.showLoading({title:""});var n=this.data.busList,s=0;if(this.data.activeScheduleIndex>-1){if(this.data.activeScheduleIndex<r){var d=(n[this.data.activeScheduleIndex]||{}).tabProductListV1,u=void 0===d?[]:d,l=u[this.data.activeProductTabIndex]&&u[this.data.activeProductTabIndex].tabText;s=b.XPRODUCT_CARD_STYLE.CONTAINER_HEIGHT+b.XPRODUCT_CARD_STYLE.DESC_ITEM_HEIGHT*(l||[]).length}n.splice(this.data.activeScheduleIndex,1,o(o({},n[this.data.activeScheduleIndex]),{},{tabProductListV1:[]}))}c.default.getXproduct({coachId:i.mtScheduleNo,fromPage:1,place:[b.PRODUCT_TAB_ENTRANCE.ENTRANCE_A,b.PRODUCT_TAB_ENTRANCE.ENTRANCE_B].join(",")}).then((function(t){t&&t.tabProductListV1&&t.tabProductListV1.length?(L.hideLoading(),n.splice(r,1,o(o({},i),{},{tabProductListV1:t.tabProductListV1})),e.setData({scrollWithAnimation:!0,activeScheduleIndex:r,busList:n},(function(){I.default.context.isMMP?e.setData({currentScheduleId:"schedule-"+i.mtScheduleNo}):(j=O.globalData.pixelRatio||S.pixelRatioBack,e.setData({scrollTop:e.data.wxScrollTop-s/j}))})),e.closeDebounce()):(e.setData({busList:n}),e.scheduleVerify(i))})).catch((function(){e.setData({busList:n}),e.scheduleVerify(i)}))}},reserveXproduct:function(t){var e=t.detail.value;this.scheduleVerify(e)},resetActiveScheduleIndex:function(){this.setData({activeScheduleIndex:-1})},resetActiveProductTabIndex:function(){this.setData({activeProductTabIndex:0})},activeProductTabChange:function(t){this.setData({activeProductTabIndex:t.detail||0})},closeDebounce:function(){this.setData({isFirstClick:!0})},createChangeScheduleOrder:function(){var t=this;D.default.trafficModuleClick("b_traffic_tudcenzk_mc"),this.setData({changeScheduleModalData:Object.assign(this.data.changeScheduleModalData,{isShow:!1})});var e={mtScheduleNo:this.data.changeMtScheduleNo,orderId:this.data.orderId,plaform:this.data.platform,coachSource:m.APP_SOURCE};c.default.createChangeOrder(e).then((function(e){if(0===e.status){var a=e.data&&e.data.changeOrderId;return h.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:b.TokenScene.LIST_PAGE_GET_LOCAL_CITY}}).then((function(e){t.gotoPay(a,e&&e.id,t.data.isFromChangeSchedule)})).catch((function(){t.gotoPay(a,"",t.data.isFromChangeSchedule)}))}t.setData({changeScheduleFailMessage:e.msg||"车站系统繁忙，请稍后再试",departureStationNumber:t.data.mapStationList&&t.data.mapStationList[0]&&t.data.mapStationList[0].phoneNumber,changeScheduleFailModalData:Object.assign(t.data.changeScheduleFailModalData,{isShow:!0})}),t.initData()})).catch((function(e){t.initData(),w.owl.error.pushError({sec_category:"bus.createChangeOrder",content:e,category:"ajaxError"},!0)}))},gotoPay:function(t,e,a){var i=a?"bus.payChangeOrder":"bus.payOrder";return(0,N.Pay)({changeOrderId:t,cityId:e,isFromChangeSchedule:a}).then((function(){return(0,R.default)().then((function(){L.navigateBack()})).catch((function(){L.navigateBack()}))})).catch((function(t){w.owl.error.pushError({sec_category:i,content:t,category:"ajaxError"},!0)}))},clickChangeCity:function(){this.data.isFromChangeSchedule||this.setData(r({},"changeCityModal.isShow",!this.data.changeCityModal.isShow))},handleChangeCity:function(t){this.clickChangeCity();var e=t.detail,a=e.startDate,r=i(e,M);this.setData({cityData:r,startDate:a}),this.refreshDate(t.detail.startDate)},hideModalHandler:function(){this.clickChangeCity()},handleBottomBar:function(t){var e=this;switch(t&&t.detail){case 0:D.default.trafficModuleClick("b_traffic_e3ya5zb5_mc"),this.showFilterModal();break;case 1:D.default.trafficModuleClick("b_traffic_7hf38ix2_mc"),this.goToMap();break;case 2:var a=this.data.bottomBarData[2].selected?"出发早-晚":"出发晚-早";D.default.trafficModuleClick("b_traffic_qi3zu3np_mc",{type:a}),this.setData(r({},"bottomBarData[2]",Object.assign(this.data.bottomBarData[2],{selected:!this.data.bottomBarData[2].selected,text:a})),(function(){e.sortBusList(e.data.busData)}))}},showFilterModal:function(){this.setData(r({},"filterModalData.isShow",!this.data.filterModalData.isShow))},confirmFilterData:function(t){var e=this,a=t&&t.detail,i=a.some((function(t){return t.selected}));this.setData(r(r({},"filterData.data",a),"bottomBarData[0].selected",i),(function(){e.sortBusList(e.data.busData)})),this.showFilterModal()},goToMap:function(){var t=this,e=(this.data.mapStationList||[]).map((function(t){return{text:t.stationName,lat:Number(t.latitude),lng:Number(t.longitude),address:t.stationAddress,phone:t.phoneNumber,businessHours:t.businessHours}}));if(e&&e.length>0){var a="".concat(m.MAP_URL,"?originSource=train-list-mmp&stations=").concat(encodeURIComponent(JSON.stringify(e)));(0,p.openH5StationPage)(a,{getH5Data:function(e){var a=e.station&&e.station.text;if(a){var i=t.data.filterData.data[0].list.map((function(t){return t&&t.label===a?o(o({},t),{},{selected:!0}):o(o({},t),{},{selected:!1})}));t.setData(r(r({},"filterData.data[0].selected",!0),"filterData.data[0].list",i),(function(){t.sortBusList(t.data.busData)}))}}})}else L.showModal({title:"提示",content:"暂无该地图",confirmText:"知道了",showCancel:!1})},navigateBack:function(){this.data.isFromChangeSchedule?L.navigateBack():this.backToPage()},reserveRequest:function(t,e,a,i){var o=this;(0,f.checkAccount)().then((function(){return L.showLoading({title:""}),c.default.reserve(t).then((function(t){L.hideLoading(),0!==t.status&&L.showModal({title:"提示",content:t.message||t.msg,showCancel:!1,confirmText:"知道了",success:function(){100003===t.status&&o.showNotificationModal()}}),0!==t.status&&100003!==t.status||L.showToast({title:e===b.RESERVE_PUSH_TYPE.TICKET_RESERVE?"票量提醒已开启":"预约成功",icon:"none",duration:2e3,success:function(){if(e===b.RESERVE_PUSH_TYPE.TICKET_RESERVE&&void 0!==i){var n=o.data.busList;n.splice(i,1),o.setData({busList:n})}else o.setData(r({},a,b.RESERVE_STATUS.RESERVED));100003!==t.status&&setTimeout((function(){o.showNotificationModal()}),2e3)}})})).catch((function(){L.hideLoading(),L.showToast({title:e===b.RESERVE_PUSH_TYPE.TICKET_RESERVE?"提醒开启失败，请您稍后重试":"预约失败，请您稍后重试",icon:"none"})}))})).catch((function(){L.hideLoading(),L.showToast({title:"请先登录美团",icon:"none",duration:2e3})}))},saleRemind:function(){D.default.trafficModuleClick("b_traffic_hn4pp750_mc",{arrive_city_code:this.data.cityData&&this.data.cityData.arrivalCityCode,bus_date:this.data.departureDateStr,depart_city_code:this.data.cityData&&this.data.cityData.departureCityCode});var t={departureCity:this.data.cityData&&this.data.cityData.departureCityName,arrivalCity:this.data.cityData&&this.data.cityData.arrivalCityName,reserveSaleRemindDateStr:this.data.departureDateStr,reservePushType:b.RESERVE_PUSH_TYPE.SALE_RESERVE};this.reserveRequest(t,b.RESERVE_PUSH_TYPE.SALE_RESERVE,"sceneNote.reserveStatus")},reserveRoute:function(){var t={departureCity:this.data.cityData&&this.data.cityData.departureCityName,arrivalCity:this.data.cityData&&this.data.cityData.arrivalCityName,reservePushType:b.RESERVE_PUSH_TYPE.ROUTE_RESERVE};this.reserveRequest(t,b.RESERVE_PUSH_TYPE.ROUTE_RESERVE,"sceneNote.reserveStatus")},reserveTicket:function(t){var e=t.detail.index,a=(0,d.default)(this.data.startDate,"YYYY-MM-DD"),i={departureCity:this.data.cityData&&this.data.cityData.departureCityName,arrivalCity:this.data.cityData&&this.data.cityData.arrivalCityName,reservePushType:b.RESERVE_PUSH_TYPE.TICKET_RESERVE,reserveTicketChangeDateStr:a};this.reserveRequest(i,b.RESERVE_PUSH_TYPE.TICKET_RESERVE,"showTicketReserve",e)},showNotificationModal:function(){S.systemInfo.notificationAuthorized||(D.default.trafficModuleView("b_traffic_0g27enok_mv"),this.setData({notificationModalData:Object.assign(this.data.notificationModalData,{isShow:!0})}))},openSetting:function(t){D.default.trafficModuleClick("b_traffic_0s170i9f_mc",{message:t.detail}),L.openSetting()},setHistoryList:function(t,e){var a=L.getStorageSync(t)||[];(a=a.filter((function(t){return t.displayName!==e.displayName}))).unshift(e),a=a.slice(0,b.SEARCH_MAX_LEN),L.setStorageSync(t,a)},clickJumpTips:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{currentTarget:{dataset:{}}},e=t.currentTarget.dataset,a=e.content,i=e.id;D.default.trafficModuleClick("b_traffic_gjcvkxzp_mc",{exchange_resource_id:i,message:""}),(0,p.jumpToNativeOrH5)(a)},onRequestLx:function(){var t=this.data.currentTip;this.data.showNoticeTips&&D.default.trafficModuleClick("b_traffic_xrgj03ii_mc",{exchange_resource_id:t&&t.id||"",message:t&&t.title||""})},setTipsModalData:function(t){this.setData({tipsModalData:t.detail})},setTipsData:function(t){var e=t.detail;if(e){var a=e.tipModalcontext,i=e.showNoticeTips,r=e.showVoucherTips,o=e.tipsCouponRemind;this.setData({tipModalcontext:a,showNoticeTips:i,showVoucherTips:r,tipsCouponRemind:o})}},setCurrentTip:function(t){this.setData({currentTip:t.detail})},showEdidemicPolicyModal:function(){var t=this.data.cityData||{},e=t.departureCityName,a=t.arrivalCityName;V=Date.now(),D.default.trafficModuleView("b_traffic_csxbzhl7_mv",{arrive_name:a,depart_time:this.data.startDate,depart_name:e}),this.setData({epidemicPolicyModalData:Object.assign(this.data.epidemicPolicyModalData,{isShow:!0})})},closePolicyModal:function(){var t=this,e=this.data.cityData||{},a=e.departureCityName,i=e.arrivalCityName;D.default.trafficModuleView("b_traffic_lbe0k6rq_mv",{exposure_duration:V?Date.now()-V:"",arrive_name:i,depart_time:this.data.startDate,depart_name:a}),L.nextTick((function(){t.setData({epidemicPolicyModalData:Object.assign(t.data.epidemicPolicyModalData,{isShow:!1})})}))},setActiveScheduleItem:function(t){var e=this,a=t.detail||{};if(2===a.displayStatus){var i=(a.specialScheduleType&&a.specialScheduleType.split(",")||[]).map((function(t){return e.data.scheduleTypeMap[t].scheduleTypeMsg}));this.setData({currentActiveSchedule:a,scheduleTypeModalData:Object.assign(this.data.scheduleTypeModalData,{isShow:!0,modalTitle:i.join("/")})}),D.default.trafficModuleView("b_traffic_3sziddqy_mv",{bus_type:i.join(",")})}}},C.default,T.default),k);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/list/index.js'});require("bus-miniprogram/pages/list/index.js");$gwx72_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_56 || [];
function gz$gwx72_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'info-icon'])
Z([3,'https://p0.meituan.net/travelcube/1d51564470085f14217df96ae3e1d9c7396.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_56=true;
var x=['./bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_56_1()
var eLX=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,eLX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.wxml'] = [$gwx72_XC_56, './bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.wxml'] = $gwx72_XC_56( './bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/alternative-coach-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.js";define("bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{alternativeSchedule:{type:Object,observer:function(){this.initData()}}},options:{},data:{prevStr:"",timeStr:"",postStr:""},lifetimes:{ready:function(){this.initData()}},methods:{initData:function(){var t=this.data.alternativeSchedule&&this.data.alternativeSchedule.title&&this.data.alternativeSchedule.title.split(/([0-2]?[0-9]:[0-5][0-9]-[0-2]?[0-9]:[0-5][0-9])/g)||[];this.setData({prevStr:t[0]||"",timeStr:t[1]||"",postStr:t[2]||""})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.js'});require("bus-miniprogram/pages/order-detail/components/alternative-coach-info/index.js");$gwx72_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_57 || [];
function gz$gwx72_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'orderInfo']],[3,'announcement']])
Z([3,'announcement-icon'])
Z([3,'https://p1.meituan.net/travelcube/da025eea16b873f071c9ad6ae999a460844.png@39w_39h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_57=true;
var x=['./bus-miniprogram/pages/order-detail/components/announcement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_57_1()
var oNX=_v()
_(r,oNX)
if(_oz(z,0,e,s,gg)){oNX.wxVkey=1
var xOX=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oNX,xOX)
}
oNX.wxXCkey=1
oNX.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/announcement/index.wxml'] = [$gwx72_XC_57, './bus-miniprogram/pages/order-detail/components/announcement/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/announcement/index.wxml'] = $gwx72_XC_57( './bus-miniprogram/pages/order-detail/components/announcement/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/announcement/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/announcement/index.js";define("bus-miniprogram/pages/order-detail/components/announcement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{orderInfo:{type:Object,value:{}}},options:{},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/announcement/index.js'});require("bus-miniprogram/pages/order-detail/components/announcement/index.js");$gwx72_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_58 || [];
function gz$gwx72_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]])
Z([3,'clickBanner'])
Z([3,'banner-image'])
Z([[6],[[6],[[7],[3,'bannerList']],[1,0]],[3,'linkUrl']])
Z([[6],[[6],[[7],[3,'bannerList']],[1,0]],[3,'id']])
Z([[6],[[6],[[7],[3,'bannerList']],[1,0]],[3,'iconUrl']])
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]])
Z([3,'banner'])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z(z[1])
Z(z[2])
Z([[6],[[7],[3,'banner']],[3,'linkUrl']])
Z([[6],[[7],[3,'banner']],[3,'id']])
Z([[6],[[7],[3,'banner']],[3,'iconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_58=true;
var x=['./bus-miniprogram/pages/order-detail/components/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_58_1()
var fQX=_v()
_(r,fQX)
if(_oz(z,0,e,s,gg)){fQX.wxVkey=1
var cRX=_mz(z,'image',['bindtap',1,'class',1,'data-content',2,'data-id',3,'src',4],[],e,s,gg)
_(fQX,cRX)
}
else if(_oz(z,6,e,s,gg)){fQX.wxVkey=2
var hSX=_v()
_(fQX,hSX)
var oTX=function(oVX,cUX,lWX,gg){
var tYX=_mz(z,'image',['bindtap',10,'class',1,'data-content',2,'data-id',3,'src',4],[],oVX,cUX,gg)
_(lWX,tYX)
return lWX
}
hSX.wxXCkey=4
_2z(z,8,oTX,e,s,gg,hSX,'banner','index','index')
}
fQX.wxXCkey=1
fQX.wxXCkey=3
fQX.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/banner/index.wxml'] = [$gwx72_XC_58, './bus-miniprogram/pages/order-detail/components/banner/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/banner/index.wxml'] = $gwx72_XC_58( './bus-miniprogram/pages/order-detail/components/banner/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/banner/index.js";define("bus-miniprogram/pages/order-detail/components/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../common/route"),t=e(require("../../../../common/lx"));Component({properties:{bannerList:{type:Array,value:[]}},data:{},observers:{bannerList:function(e){e.length>0&&e.forEach((function(e){var r=(e||{}).id,a=void 0===r?"":r;t.default.trafficModuleView("b_traffic_hmuh3cwj_mv",{exchange_resource_id:a})}))}},methods:{clickBanner:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{currentTarget:{dataset:{}}},a=e.currentTarget.dataset,i=a.content,n=a.id;t.default.trafficModuleClick("b_traffic_hmuh3cwj_mc",{exchange_resource_id:n}),(0,r.jumpToNativeOrH5)(i)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/banner/index.js'});require("bus-miniprogram/pages/order-detail/components/banner/index.js");$gwx72_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_59 || [];
function gz$gwx72_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'toPayStatus']])
Z([3,'showPriceModelHandler'])
Z([3,'buy-bottom-box'])
Z([[2,'>'],[[7],[3,'paidTotalPrice']],[1,0]])
Z([3,'buy-bottomcell-link-black'])
Z([3,'https://p0.meituan.net/travelcube/d1a60caaf43369155d39d9239f2658761078.png@30w_30h_80q'])
Z([[2,'&&'],[[7],[3,'modalData']],[[6],[[7],[3,'modalData']],[3,'isShow']]])
Z([3,'closePriceModal'])
Z([[7],[3,'modalData']])
Z([[7],[3,'orderInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_59=true;
var x=['./bus-miniprogram/pages/order-detail/components/bottom-btn/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_59_1()
var b1X=_v()
_(r,b1X)
if(_oz(z,0,e,s,gg)){b1X.wxVkey=1
var x3X=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var o4X=_v()
_(x3X,o4X)
if(_oz(z,3,e,s,gg)){o4X.wxVkey=1
var f5X=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(o4X,f5X)
}
o4X.wxXCkey=1
o4X.wxXCkey=3
_(b1X,x3X)
}
var o2X=_v()
_(r,o2X)
if(_oz(z,6,e,s,gg)){o2X.wxVkey=1
var c6X=_mz(z,'order-price-detail-modal',['bind:closePriceModal',7,'modalData',1,'orderInfo',2],[],e,s,gg)
_(o2X,c6X)
}
b1X.wxXCkey=1
b1X.wxXCkey=3
o2X.wxXCkey=1
o2X.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/bottom-btn/index.wxml'] = [$gwx72_XC_59, './bus-miniprogram/pages/order-detail/components/bottom-btn/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/bottom-btn/index.wxml'] = $gwx72_XC_59( './bus-miniprogram/pages/order-detail/components/bottom-btn/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/bottom-btn/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/bottom-btn/index.js";define("bus-miniprogram/pages/order-detail/components/bottom-btn/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=e(require("../../order-status")),r=require("../../../../common/pay"),a=require("../../../../common/payErr"),o=e(require("../../../../common/subscribeMessage")),n=e(require("../../../../common/lx")),s=e(require("../../../../utils/util")),c=t(require("../../../../../npm/@mtfe/mt-weapp-city/index.js")),u=require("../../../../config/business");Component({properties:{orderInfo:{type:Object,observer:function(){this.initStatus()}}},options:{},data:{isIPX:s.default.isIphoneX(),toPayStatus:!1,isFirstClick:!0,paidTotalPrice:0,modalData:{rightBtnText:"确认",modalTitle:"金额明细",isShow:!1,isTips:!0,isCatchClose:!0}},lifetimes:{},methods:{initStatus:function(){var t=this.data.orderInfo&&this.data.orderInfo.orderStatus,e=this.initTotalPrice();this.setData({toPayStatus:i.default.TO_PAY===t,paidTotalPrice:(parseFloat(this.data.orderInfo.paidTotalPrice)+parseFloat(e)).toFixed(2)})},initTotalPrice:function(){var t=this.data.orderInfo&&this.data.orderInfo.xOrderInfoVoList;return t&&t.reduce((function(t,e){return t+parseFloat(e.totalPrice)}),0)||0},showPriceModelHandler:function(){this.setData({modalData:Object.assign(this.data.modalData,{isShow:!0})})},closePriceModal:function(){this.setData({modalData:Object.assign(this.data.modalData,{isShow:!1})})},payHandlerDebounce:function(){var t=this;this.data.isFirstClick&&this.setData({isFirstClick:!1},(function(){t.payHandler()}))},payHandler:function(){var t=this;n.default.trafficModuleClick("b_PCSjP");var e=this.data.orderInfo.orderId;return c.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:u.TokenScene.ORDER_DETAIL_GET_CITY_INFO}}).then((function(i){t.gotoPay(e,i&&i.id)})).catch((function(){t.gotoPay(e,"")}))},gotoPay:function(t,e){var i=this;return(0,r.Pay)({orderId:t,cityId:e}).then((function(){return(0,o.default)().then((function(){i.closeDebounce(),i.triggerEvent("refreshorder",{},{})})).catch((function(){i.closeDebounce(),i.triggerEvent("refreshorder",{},{})}))})).catch((function(t){(0,a.handlePayError)(t,i.data.orderInfo),i.closeDebounce()}))},closeDebounce:function(){this.setData({isFirstClick:!0})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/bottom-btn/index.js'});require("bus-miniprogram/pages/order-detail/components/bottom-btn/index.js");$gwx72_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_60 || [];
function gz$gwx72_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCancelOrder']])
Z([[2,'&&'],[[7],[3,'cancelModalData']],[[6],[[7],[3,'cancelModalData']],[3,'isShow']]])
Z([3,'closeCancelModal'])
Z([3,'cancelOrder'])
Z([3,'handlerCancelModal'])
Z([[7],[3,'cancelModalData']])
Z([[2,'&&'],[[7],[3,'msgModalData']],[[6],[[7],[3,'msgModalData']],[3,'isShow']]])
Z([3,'handleMsgModal'])
Z(z[7])
Z([[7],[3,'msgModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_60=true;
var x=['./bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_60_1()
var o8X=_v()
_(r,o8X)
if(_oz(z,0,e,s,gg)){o8X.wxVkey=1
}
var c9X=_v()
_(r,c9X)
if(_oz(z,1,e,s,gg)){c9X.wxVkey=1
var lAY=_mz(z,'half-modal',['bind:hideModalHandler',2,'bind:leftbtnhandler',1,'bind:rightbtnhandler',2,'modalData',3],[],e,s,gg)
_(c9X,lAY)
}
var o0X=_v()
_(r,o0X)
if(_oz(z,6,e,s,gg)){o0X.wxVkey=1
var aBY=_mz(z,'half-modal',['bind:hideModalHandler',7,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
_(o0X,aBY)
}
o8X.wxXCkey=1
c9X.wxXCkey=1
c9X.wxXCkey=3
o0X.wxXCkey=1
o0X.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = [$gwx72_XC_60, './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = $gwx72_XC_60( './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/cancel-order/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/cancel-order/index.js";define("bus-miniprogram/pages/order-detail/components/cancel-order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=e(require("../../../../common/lx")),t=e(require("../../detail-api")),r=require("../../../../config/business"),n=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{orderInfo:{type:Object,value:{},observer:function(){this.initStatus()}}},options:{},data:{showCancelOrder:!1,cancelModalData:{leftBtnText:"确定",rightBtnText:"我再想想",modalTitle:"美团汽车票温馨提示",isShow:!1,isCatchClose:!0},msgModalData:{rightBtnText:"我知道了",modalTitle:"美团汽车票温馨提示",isShow:!1,isCatchClose:!0},cancelModalcontext:"当前班次购买人数较多，未来很可能会没票，确定取消订单吗？",msgModalcontext:""},methods:{initStatus:function(){var e=this.data.orderInfo.cancelOrderType;this.setData({showCancelOrder:Boolean(e)})},handlerCancelModal:function(){a.default.trafficModuleClick("b_CFfc9"),this.closeCancelModal()},closeCancelModal:function(){this.setData({cancelModalData:Object.assign(this.data.cancelModalData,{isShow:!this.data.cancelModalData.isShow})})},handleMsgModal:function(){this.setData({msgModalData:Object.assign(this.data.msgModalData,{isShow:!this.data.msgModalData.isShow})})},requestCancel:function(e,a){switch(a){case r.CANCEL_ORDER_TYPE.CANCEL_TO_PAY:return t.default.cancelOrder(e);case r.CANCEL_ORDER_TYPE.CANCEL_COLLECT:return t.default.cancelOrderCollect(e);case r.CANCEL_ORDER_TYPE.CANCEL_RETRY:return t.default.cancelOrderRetry(e);default:return t.default.cancelOrder(e)}},cancelOrder:function(){var e=this,a=this.data.orderInfo,t=a.orderId,r=a.cancelOrderType;this.requestCancel(t,r).then((function(a){e.handlerCancelModal(),a&&a.msg&&"success"!==a.msg&&(e.setData({msgModalcontext:a.msg}),e.handleMsgModal()),e.triggerEvent("refreshorder",{},{})})).catch((function(){e.handlerCancelModal(),n.showModal({title:"提示",content:"网络异常，请稍后再试",showCancel:!1,confirmText:"知道了"}),e.triggerEvent("refreshorder",{},{})}))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/cancel-order/index.js'});require("bus-miniprogram/pages/order-detail/components/cancel-order/index.js");$gwx72_XC_61=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_61 || [];
function gz$gwx72_XC_61_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_61_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_61_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_61_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowInfo']])
Z([3,'collect-ticket-container'])
Z([3,'clickTakeTicket'])
Z([3,'collect-desc'])
Z([3,'collect-ticket-arrow'])
Z([3,'https://p0.meituan.net/travelcube/1c1c96e534adbe44001801f04e1b46391053.png'])
Z([[2,'==='],[[7],[3,'showTakeBusWayTypeMMP']],[1,3]])
Z([[7],[3,'orderInfo']])
Z([3,'ticket-info-independent'])
Z([[7],[3,'isSameTicketCode']])
Z([[7],[3,'isSamePassword']])
Z([[7],[3,'isSameVerifyCode']])
Z([3,'passenger-ticket-info'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'ticketListInfo']])
Z([[6],[[7],[3,'item']],[3,'credentialsIdNo']])
Z([[2,'||'],[[2,'!'],[[7],[3,'index']]],[[2,'&&'],[[2,'&&'],[[7],[3,'index']],[[2,'!'],[[7],[3,'isShowBtnText']]]],[[7],[3,'btnText']]]])
Z([3,'passenger-ticket-info-item'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSameTicketCode']]],[[6],[[7],[3,'item']],[3,'ticketCode']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSamePassword']]],[[6],[[7],[3,'item']],[3,'ticketPassword']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSameVerifyCode']]],[[6],[[7],[3,'item']],[3,'ticketVerifyCode']]])
Z([[7],[3,'btnText']])
Z([[2,'&&'],[[7],[3,'noticeModalData']],[[6],[[7],[3,'noticeModalData']],[3,'isShow']]])
Z([3,'closeNoticeModal'])
Z([3,'jumpNavPage'])
Z([[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']])
Z([[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'changeOrderDeadLine']],[1,' 前']])
Z([3,'true'])
Z([[6],[[7],[3,'orderInfo']],[3,'departureStationInfo']])
Z([[2,'||'],[[6],[[7],[3,'orderInfo']],[3,'maxLimit']],[1,5]])
Z([[7],[3,'noticeModalData']])
Z([[6],[[7],[3,'orderInfo']],[3,'refundInformation']])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'returnTicketDeadLine']],[1,' 前']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'tabIndex']]])
Z([[7],[3,'tabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_61_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_61_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_61=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_61=true;
var x=['./bus-miniprogram/pages/order-detail/components/collect-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_61_1()
var eDY=_v()
_(r,eDY)
if(_oz(z,0,e,s,gg)){eDY.wxVkey=1
var bEY=_n('view')
_rz(z,bEY,'class',1,e,s,gg)
var oHY=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var fIY=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oHY,fIY)
_(bEY,oHY)
var oFY=_v()
_(bEY,oFY)
if(_oz(z,6,e,s,gg)){oFY.wxVkey=1
var cJY=_n('e-ticket')
_rz(z,cJY,'orderInfo',7,e,s,gg)
_(oFY,cJY)
}
else{oFY.wxVkey=2
var hKY=_n('view')
var oLY=_n('view')
_rz(z,oLY,'class',8,e,s,gg)
var cMY=_v()
_(oLY,cMY)
if(_oz(z,9,e,s,gg)){cMY.wxVkey=1
}
var oNY=_v()
_(oLY,oNY)
if(_oz(z,10,e,s,gg)){oNY.wxVkey=1
}
var lOY=_v()
_(oLY,lOY)
if(_oz(z,11,e,s,gg)){lOY.wxVkey=1
}
cMY.wxXCkey=1
oNY.wxXCkey=1
lOY.wxXCkey=1
_(hKY,oLY)
var aPY=_n('view')
_rz(z,aPY,'class',12,e,s,gg)
var eRY=_v()
_(aPY,eRY)
var bSY=function(xUY,oTY,oVY,gg){
var cXY=_v()
_(oVY,cXY)
if(_oz(z,17,xUY,oTY,gg)){cXY.wxVkey=1
var hYY=_n('view')
_rz(z,hYY,'class',18,xUY,oTY,gg)
var oZY=_v()
_(hYY,oZY)
if(_oz(z,19,xUY,oTY,gg)){oZY.wxVkey=1
}
var c1Y=_v()
_(hYY,c1Y)
if(_oz(z,20,xUY,oTY,gg)){c1Y.wxVkey=1
}
var o2Y=_v()
_(hYY,o2Y)
if(_oz(z,21,xUY,oTY,gg)){o2Y.wxVkey=1
}
oZY.wxXCkey=1
c1Y.wxXCkey=1
o2Y.wxXCkey=1
_(cXY,hYY)
}
cXY.wxXCkey=1
return oVY
}
eRY.wxXCkey=2
_2z(z,15,bSY,e,s,gg,eRY,'item','index','{{item.credentialsIdNo}}')
var tQY=_v()
_(aPY,tQY)
if(_oz(z,22,e,s,gg)){tQY.wxVkey=1
}
tQY.wxXCkey=1
_(hKY,aPY)
_(oFY,hKY)
}
var xGY=_v()
_(bEY,xGY)
if(_oz(z,23,e,s,gg)){xGY.wxVkey=1
var l3Y=_mz(z,'notice-modal',['bind:closeNoticeModal',24,'bind:goStationPage',1,'canChangeTicket',2,'canReturnTicket',3,'changeTicketTimeLimitTip',4,'closeNoticeModalByself',5,'departureStationInfo',6,'maxLimit',7,'noticeModalData',8,'refundInformation',9,'returnTicketTimeLimitTip',10,'scrollView',11,'tabIndex',12],[],e,s,gg)
_(xGY,l3Y)
}
oFY.wxXCkey=1
oFY.wxXCkey=3
xGY.wxXCkey=1
xGY.wxXCkey=3
_(eDY,bEY)
}
eDY.wxXCkey=1
eDY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_61";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_61();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/collect-ticket/index.wxml'] = [$gwx72_XC_61, './bus-miniprogram/pages/order-detail/components/collect-ticket/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/collect-ticket/index.wxml'] = $gwx72_XC_61( './bus-miniprogram/pages/order-detail/components/collect-ticket/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/collect-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/collect-ticket/index.js";define("bus-miniprogram/pages/order-detail/components/collect-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../common/route"),o=t(require("../../order-status")),i=require("../../../../config/business");Component({properties:{orderInfo:{type:Object,observer:function(){this.initCollectInfo()}}},lifetimes:{},options:{},data:{collect:{},isShowInfo:!1,title:"",isSameTicketCode:!1,isSamePassword:!1,isSameVerifyCode:!1,ticketListInfo:[],ticketCode:"",ticketPassword:"",ticketVerifyCode:"",btnText:"",isShowBtnText:!1,noticeModalData:{rightBtnText:"知道了",showCloseBtn:!0,isShow:!1,isTips:!0,isCatchClose:!0},tabIndex:1},observers:{isShowBtnText:function(t){this.setData({btnText:t?"展开全部(".concat(this.data.orderInfo&&this.data.orderInfo.ticketVoList.length,")"):this.data.ticketListInfo.length>1?"收起":""})}},methods:{initCollectInfo:function(){var t=this.data.orderInfo,e=t.ticketVoList,a=void 0===e?[]:e,s=t.orderStatus,n=void 0===s?"":s,r=t.showTakeBusWayTypeMMP,c="";switch(r){case i.TAKE_BUS_TYPE.IDENTITY_CARD:c="无需取票，凭身份证乘车";break;case i.TAKE_BUS_TYPE.PAPER_TICKET:c="请携身份证原件取纸质车票乘车";break;case i.TAKE_BUS_TYPE.E_TICKET:c="无需取票，凭电子车票刷码乘车"}var d=[o.default.TICKET_SUCCESS,o.default.TICKET_REFUND_FAIL,o.default.DEPART,o.default.CHANGE_SUCCESS].indexOf(n)>-1,m=!1,l=!1,h=!1,f="",u="",T="",S=!1;if(a&&a.length&&a.length>1){S=!0;var E=this.getCommonElement(a,"ticketCode");m=E.isSame&&E.commonEle,f=E.commonEle;var C=this.getCommonElement(a,"ticketPassword");l=C.isSame&&C.commonEle,u=C.commonEle;var k=this.getCommonElement(a,"ticketVerifyCode");h=k.isSame&&k.commonEle,T=k.commonEle}this.setData({showTakeBusWayTypeMMP:r,isShowInfo:d,ticketListInfo:a,title:c,isSameTicketCode:m,ticketCode:f,isSamePassword:l,ticketPassword:u,isSameVerifyCode:h,ticketVerifyCode:T,isShowBtnText:S})},getCommonElement:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=arguments.length>1?arguments[1]:void 0,o=t.map((function(t){return t&&t[e]}));if(!o||!o.length)return{isSame:!1,commonEle:""};var i=o[0],a=o.some((function(t){return i!==t}));return a?{isSame:!1,commonEle:""}:{isSame:!0,commonEle:i}},clickBtnText:function(){this.setData({isShowBtnText:!this.data.isShowBtnText})},clickTakeTicket:function(){this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!0}),tabIndex:4})},jumpNavPage:function(){var t=this.data.orderInfo.departureStationInfo,o=void 0===t?{}:t;(0,e.goNavPage)(o)},closeNoticeModal:function(){this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!1})})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/collect-ticket/index.js'});require("bus-miniprogram/pages/order-detail/components/collect-ticket/index.js");$gwx72_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_62 || [];
function gz$gwx72_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-service-container'])
Z([3,'goToUrl'])
Z([3,'service'])
Z([3,'detail-arrow'])
Z([3,'https://p0.meituan.net/travelcube/1c1c96e534adbe44001801f04e1b46391053.png'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'faqData']])
Z([3,'clickQuestion'])
Z([3,'custom-question-item-container'])
Z([[7],[3,'index']])
Z([a,[3,'question-arrow '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isOpen']],[1,'question-arrow-rotate'],[1,'']]])
Z([3,'https://p0.meituan.net/travelcube/2043cc2bab0a575c42956a378ad0d457777.png'])
Z([3,'index1'])
Z([3,'list'])
Z([[6],[[7],[3,'item']],[3,'answer']])
Z([[6],[[7],[3,'item']],[3,'isOpen']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_62=true;
var x=['./bus-miniprogram/pages/order-detail/components/custom-service/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_62_1()
var t5Y=_n('view')
_rz(z,t5Y,'class',0,e,s,gg)
var e6Y=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var b7Y=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(e6Y,b7Y)
_(t5Y,e6Y)
var o8Y=_v()
_(t5Y,o8Y)
var x9Y=function(fAZ,o0Y,cBZ,gg){
var oDZ=_mz(z,'view',['catchtap',8,'class',1,'data-value',2],[],fAZ,o0Y,gg)
var cEZ=_mz(z,'image',['class',11,'src',1],[],fAZ,o0Y,gg)
_(oDZ,cEZ)
var oFZ=_v()
_(oDZ,oFZ)
var lGZ=function(tIZ,aHZ,eJZ,gg){
var oLZ=_v()
_(eJZ,oLZ)
if(_oz(z,16,tIZ,aHZ,gg)){oLZ.wxVkey=1
}
oLZ.wxXCkey=1
return eJZ
}
oFZ.wxXCkey=2
_2z(z,15,lGZ,fAZ,o0Y,gg,oFZ,'list','index1','')
_(cBZ,oDZ)
return cBZ
}
o8Y.wxXCkey=4
_2z(z,7,x9Y,e,s,gg,o8Y,'item','index','')
_(r,t5Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/custom-service/index.wxml'] = [$gwx72_XC_62, './bus-miniprogram/pages/order-detail/components/custom-service/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/custom-service/index.wxml'] = $gwx72_XC_62( './bus-miniprogram/pages/order-detail/components/custom-service/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/custom-service/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/custom-service/index.js";define("bus-miniprogram/pages/order-detail/components/custom-service/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../common/route"),e=t(require("../../../../common/lx"));Component({properties:{faqList:{type:Array,observer:function(){this.initFaqList()}},helpUrl:{type:String,value:""}},lifetimes:{ready:function(){e.default.trafficModuleView("b_traffic_1cj9qi7z_mv")}},options:{},data:{faqData:[]},methods:{initFaqList:function(){var t=this.data.faqList||[];t=t.map((function(t){return Object.assign(t,{isOpen:!1})})),this.setData({faqData:t})},clickQuestion:function(t){var a=this,i=(t&&t.currentTarget&&t.currentTarget.dataset).value,r=void 0===i?"":i;if(r||0===r){var n=this.data.faqData;n=n.map((function(t,i){return i===r?(e.default.trafficModuleClick("b_traffic_4ujtjen6_mc",{message:t.question}),Object.assign({},t,{isOpen:!a.data.faqData[r].isOpen})):t})),this.setData({faqData:n})}},goToUrl:function(){this.data.helpUrl&&((0,a.goCustomServicePage)(this.data.helpUrl),e.default.trafficModuleClick("b_traffic_bwhg6tuz_mc"))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/custom-service/index.js'});require("bus-miniprogram/pages/order-detail/components/custom-service/index.js");$gwx72_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_63 || [];
function gz$gwx72_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'e-ticket-container'])
Z([3,'code-container'])
Z([3,'showETicketModal'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'1']],[1,'qr-code'],[1,'bar-code']])
Z([a,[3,'data:image/png;base64,'],[[6],[[7],[3,'firstTicket']],[3,'qrCodeBase64']]])
Z([[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'2']])
Z([[7],[3,'btnText']])
Z([[7],[3,'isShowTicketModal']])
Z([a,[3,'e-ticket-modal-view '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'firstTicket']],[3,'qrCodeType']],[1,'1']],[1,'qr-code-modal-view'],[1,'bar-code-modal-view']]])
Z([[2,'==='],[[6],[[7],[3,'ticketListInfo']],[3,'length']],[1,1]])
Z([[8],'ticket',[[7],[3,'ticket']]])
Z([3,'e-ticket-slide'])
Z([3,'handleSwiperIndexChange'])
Z([3,'swiper-container'])
Z([3,'easeOutCubic'])
Z([3,'68rpx'])
Z(z[15])
Z([3,'ticket'])
Z([[7],[3,'ticketListInfo']])
Z([3,'index'])
Z([[9],[[9],[[8],'ticket',[[7],[3,'ticket']]],[[8],'index',[[7],[3,'index']]]],[[8],'swiperCurrent',[[7],[3,'swiperCurrent']]]])
Z(z[11])
Z([[2,'>'],[[6],[[7],[3,'ticketListInfo']],[3,'length']],[1,1]])
Z([3,'closeTicketModal'])
Z([3,'e-ticket-modal-view-close'])
Z([3,'https://p0.meituan.net/travelcube/b5305f72b3121846bdec351f369a801c4113.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_63=true;
var x=['./bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml','./slide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_63_1()
var oNZ=e_[x[0]].i
_ai(oNZ,x[1],e_,x[0],1,1)
var fOZ=_n('view')
var hQZ=_n('view')
_rz(z,hQZ,'class',0,e,s,gg)
var cSZ=_n('view')
_rz(z,cSZ,'class',1,e,s,gg)
var lUZ=_mz(z,'image',['catchtap',2,'class',1,'src',2],[],e,s,gg)
_(cSZ,lUZ)
var oTZ=_v()
_(cSZ,oTZ)
if(_oz(z,5,e,s,gg)){oTZ.wxVkey=1
}
oTZ.wxXCkey=1
_(hQZ,cSZ)
var oRZ=_v()
_(hQZ,oRZ)
if(_oz(z,6,e,s,gg)){oRZ.wxVkey=1
}
oRZ.wxXCkey=1
_(fOZ,hQZ)
var cPZ=_v()
_(fOZ,cPZ)
if(_oz(z,7,e,s,gg)){cPZ.wxVkey=1
var aVZ=_n('view')
_rz(z,aVZ,'class',8,e,s,gg)
var tWZ=_v()
_(aVZ,tWZ)
if(_oz(z,9,e,s,gg)){tWZ.wxVkey=1
var bYZ=_v()
_(tWZ,bYZ)
var oZZ=_oz(z,11,e,s,gg)
var x1Z=_gd(x[0],oZZ,e_,d_)
if(x1Z){
var o2Z=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
bYZ.wxXCkey=3
x1Z(o2Z,o2Z,bYZ,gg)
gg.f=cur_globalf
}
else _w(oZZ,x[0],1,1191)
}
else{tWZ.wxVkey=2
var f3Z=_mz(z,'swiper',['bindchange',12,'class',1,'easingFunction',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var c4Z=_v()
_(f3Z,c4Z)
var h5Z=function(c7Z,o6Z,o8Z,gg){
var a0Z=_v()
_(o8Z,a0Z)
var tA1=_oz(z,21,c7Z,o6Z,gg)
var eB1=_gd(x[0],tA1,e_,d_)
if(eB1){
var bC1=_1z(z,20,c7Z,o6Z,gg) || {}
var cur_globalf=gg.f
a0Z.wxXCkey=3
eB1(bC1,bC1,a0Z,gg)
gg.f=cur_globalf
}
else _w(tA1,x[0],1,1491)
return o8Z
}
c4Z.wxXCkey=2
_2z(z,18,h5Z,e,s,gg,c4Z,'ticket','index','index')
_(tWZ,f3Z)
}
var eXZ=_v()
_(aVZ,eXZ)
if(_oz(z,22,e,s,gg)){eXZ.wxVkey=1
}
var oD1=_mz(z,'image',['catchtap',23,'class',1,'src',2],[],e,s,gg)
_(aVZ,oD1)
tWZ.wxXCkey=1
eXZ.wxXCkey=1
_(cPZ,aVZ)
}
cPZ.wxXCkey=1
cPZ.wxXCkey=3
_(r,fOZ)
oNZ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'] = [$gwx72_XC_63, './bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml'] = $gwx72_XC_63( './bus-miniprogram/pages/order-detail/components/e-ticket/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/e-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/e-ticket/index.js";define("bus-miniprogram/pages/order-detail/components/e-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js"));Component({properties:{orderInfo:{type:Object,observer:function(){this.initETicketInfo()}}},lifetimes:{},options:{},data:{ticketListInfo:[],ticket:{},firstTicket:{},btnText:"",isShowTicketModal:!1,swiperCurrent:0},methods:{initETicketInfo:function(){var t=this.data.orderInfo.ticketVoList,e=void 0===t?[]:t,i="",n=e[0]||{};e&&e.length&&e.length>1&&(i="查看全部(".concat(e.length,")")),this.setData({ticketListInfo:e,firstTicket:n,ticket:n,btnText:i})},showETicketModal:function(){this.setData({isShowTicketModal:!0,swiperCurrent:0},(function(){t.default.emit("modalShowChange",!0)}))},closeTicketModal:function(){this.setData({isShowTicketModal:!1},(function(){t.default.emit("modalShowChange",!1)}))},handleSwiperIndexChange:function(t){var e=t.detail.current;this.setData({swiperCurrent:e})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/e-ticket/index.js'});require("bus-miniprogram/pages/order-detail/components/e-ticket/index.js");$gwx72_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_64 || [];
function gz$gwx72_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z(z[0])
Z([3,'half-modal'])
Z([[7],[3,'modalData']])
Z([3,'price-list'])
Z([[6],[[7],[3,'adult']],[3,'length']])
Z([[6],[[7],[3,'kid']],[3,'length']])
Z([[7],[3,'isShowPromotionPrice']])
Z([[7],[3,'isShowOrderServiceFee']])
Z([[7],[3,'isShowOrderChangeFee']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_64=true;
var x=['./bus-miniprogram/pages/order-detail/components/order-price-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_64_1()
var oF1=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'id',1,'modalData',2],[],e,s,gg)
var fG1=_n('view')
_rz(z,fG1,'class',4,e,s,gg)
var cH1=_v()
_(fG1,cH1)
if(_oz(z,5,e,s,gg)){cH1.wxVkey=1
}
var hI1=_v()
_(fG1,hI1)
if(_oz(z,6,e,s,gg)){hI1.wxVkey=1
}
var oJ1=_v()
_(fG1,oJ1)
if(_oz(z,7,e,s,gg)){oJ1.wxVkey=1
}
var cK1=_v()
_(fG1,cK1)
if(_oz(z,8,e,s,gg)){cK1.wxVkey=1
}
var oL1=_v()
_(fG1,oL1)
if(_oz(z,9,e,s,gg)){oL1.wxVkey=1
}
cH1.wxXCkey=1
hI1.wxXCkey=1
oJ1.wxXCkey=1
cK1.wxXCkey=1
oL1.wxXCkey=1
_(oF1,fG1)
_(r,oF1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/order-price-detail/index.wxml'] = [$gwx72_XC_64, './bus-miniprogram/pages/order-detail/components/order-price-detail/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/order-price-detail/index.wxml'] = $gwx72_XC_64( './bus-miniprogram/pages/order-detail/components/order-price-detail/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/order-price-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/order-price-detail/index.js";define("bus-miniprogram/pages/order-detail/components/order-price-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../config/project");Component({properties:{orderInfo:{type:Object,value:{}},modalData:{type:Object,value:{rightBtnText:"确认",modalTitle:"金额明细",isShow:!1,isTips:!0,isCatchClose:!0}}},options:{},data:{adult:{},kid:{},xProductPrice:0,isShowPromotionPrice:!1,isShowOrderServiceFee:!1,isShowOrderChangeFee:!1,ticketLength:0,unitServiceFee:0},lifetimes:{},observers:{orderInfo:function(){this.initTrainInfo()}},methods:{initTrainInfo:function(){var e=this.data.orderInfo,t=e.ticketVoList,r=void 0===t?[]:t,i=e.promotionTotalPrice,n=e.orderServiceFee,o=e.changeOrderFee,c=this.getPassengerTypeList(r),a=c.adult,s=c.kid,d=this.initTotalPrice();this.setData({adult:a,kid:s,xProductPrice:d,isShowPromotionPrice:Number(i),isShowOrderServiceFee:Number(n),isShowOrderChangeFee:Number(o),ticketLength:"".concat(r.length),unitServiceFee:"".concat(Number(n)/r.length),unitChangeServiceFee:"".concat(Number(o)/r.length)})},initTotalPrice:function(){var e=this.data.orderInfo&&this.data.orderInfo.xOrderInfoVoList;return e&&e.reduce((function(e,t){return e+parseFloat(t.totalPrice)}),0)||0},getPassengerTypeList:function(t){var r=t.filter((function(t){return"".concat(t.passengerType)===e.PASSENGER_TYPE.ADULT}))||[],i=t.filter((function(t){return"".concat(t.passengerType)===e.PASSENGER_TYPE.KID}))||[];return{adult:{length:r.length,price:r[0]&&r[0].ticketPrice},kid:{length:i.length,price:i[0]&&i[0].ticketPrice}}},closeModal:function(){this.triggerEvent("closePriceModal")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/order-price-detail/index.js'});require("bus-miniprogram/pages/order-detail/components/order-price-detail/index.js");$gwx72_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_65 || [];
function gz$gwx72_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z(z[0])
Z([3,'half-modal'])
Z([[7],[3,'modalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_65=true;
var x=['./bus-miniprogram/pages/order-detail/components/passengers/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_65_1()
var aN1=_mz(z,'half-modal',['bind:hideModalHandler',0,'bind:rightbtnhandler',1,'id',1,'modalData',2],[],e,s,gg)
_(r,aN1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/passengers/index.wxml'] = [$gwx72_XC_65, './bus-miniprogram/pages/order-detail/components/passengers/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/passengers/index.wxml'] = $gwx72_XC_65( './bus-miniprogram/pages/order-detail/components/passengers/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/passengers/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/passengers/index.js";define("bus-miniprogram/pages/order-detail/components/passengers/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{orderInfo:{type:Object,value:{}},modalData:{type:Object,value:{}}},options:{},data:{passengerList:[]},lifetimes:{},observers:{orderInfo:function(e){this.setData({passengerList:e&&e.ticketVoList||[]})}},methods:{closeModal:function(){this.triggerEvent("closePassengerModal")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/passengers/index.js'});require("bus-miniprogram/pages/order-detail/components/passengers/index.js");$gwx72_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_66 || [];
function gz$gwx72_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTicketModule']])
Z([3,'clickConfirmBtn'])
Z([3,'getPageFrom'])
Z([[7],[3,'btnText']])
Z([1,30])
Z([[7],[3,'cityData']])
Z([[7],[3,'startDate']])
Z([[7],[3,'withBubble']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_66=true;
var x=['./bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_66_1()
var eP1=_v()
_(r,eP1)
if(_oz(z,0,e,s,gg)){eP1.wxVkey=1
var bQ1=_mz(z,'select-city-calendar',['bind:clickBtn',1,'bind:getPageFrom',1,'btnText',2,'calendarRange',3,'cityData',4,'startDate',5,'withBubble',6],[],e,s,gg)
_(eP1,bQ1)
}
eP1.wxXCkey=1
eP1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'] = [$gwx72_XC_66, './bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'] = $gwx72_XC_66( './bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/rebook-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js";define("bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../order-status")),r=t(require("../../../../../npm/date-fns/format/index.js")),i=require("../../../../common/route"),d=t(require("../../../../common/lx"));Component({properties:{orderInfo:{type:Object,value:{},observer:function(){this.initStatus()}},withBubble:{type:Boolean,value:!1}},options:{},data:{departureCityName:"",arrivalCityName:"",cityData:{departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:""},startDate:"",btnText:"",isShowTicketModule:!1},methods:{initStatus:function(){var t=this,r=this.data.orderInfo&&this.data.orderInfo.orderStatus,i=this.getStationAndDate(),o=i.departureCityName,n=void 0===o?"":o,u=i.arrivalCityName,s=void 0===u?"":u,f=i.departureCityCode,C=void 0===f?"":f,l=i.arrivalCityCode,y=void 0===l?"":l,m=i.startDate,c=void 0===m?"":m,v=i.btnText,h=void 0===v?"":v;this.setData({departureCityName:n,arrivalCityName:s,cityData:e(e({},this.data.cityData),{},{departureCityName:n,arrivalCityName:s,departureCityCode:C,arrivalCityCode:y}),startDate:c,isShowTicketModule:!([a.default.TO_PAY,a.default.TICKET_REFUND_FAIL].indexOf(r)>-1),btnText:h},(function(){t.data.isShowTicketModule&&d.default.trafficModuleView("b_traffic_ju59lsjs_mv")}))},getPageFrom:function(t){this.triggerEvent("getPageFrom",t.detail)},getStationAndDate:function(){var t=this.data.orderInfo||{},e=t.orderStatus,i="",d="",o="",n="",u=t.returnjourneyDate||(0,r.default)(new Date,"YYYY-MM-DD"),s="";switch(e){case a.default.TICKET_SUCCESS:case a.default.PAID:case a.default.TICKETING:i=this.data.orderInfo&&this.data.orderInfo.arrivalCityName,d=this.data.orderInfo&&this.data.orderInfo.departureCityName,o=this.data.orderInfo&&this.data.orderInfo.arrivalCityCode,n=this.data.orderInfo&&this.data.orderInfo.departureCityCode,s="购买返程车票";break;case a.default.TO_PAY:case a.default.TICKET_REFUND_FAIL:break;default:i=this.data.orderInfo&&this.data.orderInfo.departureCityName,d=this.data.orderInfo&&this.data.orderInfo.arrivalCityName,o=this.data.orderInfo&&this.data.orderInfo.departureCityCode,n=this.data.orderInfo&&this.data.orderInfo.arrivalCityCode,s="重新购买车票"}return{departureCityName:i,arrivalCityName:d,departureCityCode:o,arrivalCityCode:n,startDate:u,btnText:s}},clickConfirmBtn:function(t){var r=t&&t.detail,o=r.departureCityName,n=void 0===o?"":o,u=r.arrivalCityName,s=void 0===u?"":u,f=r.startDate,C=void 0===f?"":f,l=this.data.orderInfo&&this.data.orderInfo.orderStatus;[a.default.TICKET_SUCCESS,a.default.TICKETING].indexOf(l)>-1?d.default.trafficModuleClick("b_hdKFd",{arrive_city_name:s,depart_city_name:n,go_date:C}):d.default.trafficModuleClick("b_traffic_85sqt5en_mc",{arrive_city_name:s,depart_city_name:n,go_date:C}),(0,i.goListPage)(e({},t.detail))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js'});require("bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js");$gwx72_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_67 || [];
function gz$gwx72_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'status-icon'])
Z([[7],[3,'statusIconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_67=true;
var x=['./bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_67_1()
var xS1=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,xS1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'] = [$gwx72_XC_67, './bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'] = $gwx72_XC_67( './bus-miniprogram/pages/order-detail/components/status-tips/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/status-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/status-tips/index.js";define("bus-miniprogram/pages/order-detail/components/status-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../order-status"));Component({properties:{orderInfo:{type:Object,observer:function(){this.initOrderStatus()}},countdownStr:{type:String,observer:function(){this.initOrderStatus()}}},options:{},data:{statusIconUrl:"",orderDesc:""},methods:{initOrderStatus:function(){var t=this.getStatusTips(this.data.orderInfo.orderStatus),e=this.initOrderDesc();this.setData({statusIconUrl:t,orderDesc:e})},getStatusTips:function(e){var a=[t.default.TICKETING,t.default.TICKET_REFUNDING].indexOf(e)>-1,d=[t.default.MONEY_REFUNDING,t.default.MONEY_FORCE_REFUNDING,t.default.CHANGING].indexOf(e)>-1,n=[t.default.FAILED,t.default.TICKET_FAIL,t.default.TICKET_REFUND_FAIL,t.default.TICKET_PARTIAL_REFUND_FAIL].indexOf(e)>-1,r=[t.default.TO_PAY].indexOf(e)>-1,s="https://p0.meituan.net/travelcube/1e0a66af0e208ecfe145e6a337fd836d438.png";return d?s="https://p0.meituan.net/travelcube/ac14e79c913d7b1a6e261a84d9e9171a1908.png@44w_44h_80q":a?s="https://p0.meituan.net/travelcube/51eaac4bbddba766811fe364d4893ba291768.gif":n?s="https://p0.meituan.net/travelcube/501184ff570c41cea4c8fd524ef18c4c1946.png@44w_44h_80q":r&&(s="https://p0.meituan.net/travelcube/d5af06380d923fc3cd7b62e24ab7616f1340.png"),s},initOrderDesc:function(){var e=this.data.orderInfo&&this.data.orderInfo.orderStatus,a="",d=this.data.orderInfo&&this.data.orderInfo.orderStatusDesc;switch(e){case t.default.TO_PAY:var n=this.data.countdownStr&&this.data.countdownStr.split(":")[0]||"",r=this.data.countdownStr&&this.data.countdownStr.split(":")[1]||"",s='<span style="display: inline-block; width: 15px; height: 15px; padding: 2px; box-sizing: border-box; border-radius: 3px; font-size: 10px; line-height: 11px; background-color:#FFF9E6;">';a='余票变动频繁，请在<span style="display: inline-block; padding: 0 3px; font-family: PingFangSC-Medium; color:#A16C00;">'.concat(s+n+'</span><span style="display: inline-block; width: 8px;">:</span>'+s+r+"</span>","</span>内完成支付");break;case t.default.CHANGING:case t.default.CHANGE_SUCCESS:case t.default.TICKETING:case t.default.TICKET_FAIL:case t.default.TICKET_REFUNDING:case t.default.TICKET_REFUND_FAIL:case t.default.TICKET_REFUND_SUCCESS:case t.default.TICKET_PARTIAL_REFUND_SUCCESS:case t.default.TICKET_PARTIAL_REFUND_FAIL:case t.default.MONEY_REFUNDING:case t.default.MONEY_REFUND_SUCCESS:a="";break;default:a=d}return a}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/status-tips/index.js'});require("bus-miniprogram/pages/order-detail/components/status-tips/index.js");$gwx72_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_68 || [];
function gz$gwx72_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShow']],[[7],[3,'voucherList']]])
Z([3,'closeDialog'])
Z([3,'close-image'])
Z([3,'https://p0.meituan.net/travelcube/b10a7387a9edb865fa93e3548bc26a733699.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_68=true;
var x=['./bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_68_1()
var fU1=_v()
_(r,fU1)
if(_oz(z,0,e,s,gg)){fU1.wxVkey=1
var cV1=_mz(z,'image',['catchtap',1,'class',1,'src',2],[],e,s,gg)
_(fU1,cV1)
}
fU1.wxXCkey=1
fU1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.wxml'] = [$gwx72_XC_68, './bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.wxml'] = $gwx72_XC_68( './bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.js";define("bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../utils/util.js")),t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{isShow:{type:Boolean,value:!1},list:{type:Array,value:[],observer:function(e){e&&e.length&&this.initVoucherList(e)}}},data:{time:"",voucherList:null},methods:{initVoucherList:function(t){var i=t.map((function(t){return Object.assign({},t,{endTime:e.default.formatTime(t.endTime,"yyyy年MM月dd日")})}));this.setData({voucherList:i})},linkTo:function(e){var i=(e.currentTarget&&e.currentTarget.dataset).value;t.navigateTo({url:i&&i.landingPageURL})},closeDialog:function(){this.triggerEvent("closeTicketMachineModal")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.js'});require("bus-miniprogram/pages/order-detail/components/ticket-machine-voucher/index.js");$gwx72_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_69 || [];
function gz$gwx72_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-info'])
Z([[7],[3,'scheduleTypeText']])
Z([3,'clickScheduleType'])
Z([3,'bus-type-more'])
Z([3,'https://p0.meituan.net/travelcube/ca4470a95f902ba7935f90cff2aa2ed1720.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'scheduleTypeText']]],[[7],[3,'isChangeOrder']]])
Z([[6],[[7],[3,'alternativeSchedule']],[3,'title']])
Z([[7],[3,'alternativeSchedule']])
Z([3,'nav-map-image'])
Z([3,'https://p0.meituan.net/travelcube/fc833c3b396fd723ab55b87ef325c17814961.png'])
Z([3,'train-info-time'])
Z([a,[3,'padding-left: '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'scheduleTypeText']]],[[7],[3,'isChangeOrder']]],[1,'18px'],[1,'0']]])
Z([[6],[[7],[3,'orderInfo']],[3,'runTimeFormat']])
Z([3,'showRunTimeTips'])
Z([3,'hav-popup'])
Z([3,'https://p1.meituan.net/travelcube/feeaad707013bc22057f7f9763caee832591.png'])
Z([[7],[3,'isShowRunTimeTips']])
Z([3,'run-time-tips'])
Z([3,'arrow'])
Z([3,'https://p1.meituan.net/travelcube/965f776a7d19f12b6ff4b32d072898b8736.png@27w_12h_80q'])
Z(z[13])
Z([3,'close-btn'])
Z([3,'https://p0.meituan.net/travelcube/debc19fc54ce6d84a1839235ade4bfe3685.png@24w_24h_80q'])
Z([a,[3,'train-info-station '],[[2,'?:'],[[7],[3,'iscloseTips']],[1,''],[1,'bottom']]])
Z([3,'station-icon'])
Z([3,'https://p0.meituan.net/travelcube/c372158a1f396be77a7bbf1e09a3964b277.png'])
Z([[7],[3,'isShowNavIcon']])
Z([3,'jumpNavPage'])
Z([3,'station-navigation'])
Z([3,'navigation-icon'])
Z([3,'https://p0.meituan.net/travelcube/f59b79d2cb31dc97d5810d7b6f4088f31578.png'])
Z([[7],[3,'isShowBusInfoTips']])
Z(z[18])
Z(z[19])
Z([3,'openPassengerModal'])
Z([3,'passenger-detail'])
Z([3,'detail-arrow'])
Z([3,'https://p0.meituan.net/travelcube/1c1c96e534adbe44001801f04e1b46391053.png'])
Z([3,'refund-container'])
Z([[6],[[7],[3,'orderInfo']],[3,'isShowReturnRuleDesc']])
Z([3,'showNoticeModal'])
Z([3,'refund-tips'])
Z([3,'0'])
Z([[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']]],[[2,'==='],[[7],[3,'returnTicketDeadLine']],[[7],[3,'changeOrderDeadLine']]]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']]],[[2,'!=='],[[7],[3,'returnTicketDeadLine']],[[7],[3,'changeOrderDeadLine']]]])
Z([[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']],[[2,'||'],[[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']],[[2,'!=='],[[7],[3,'returnTicketDeadLine']],[[7],[3,'changeOrderDeadLine']]]],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']]]]])
Z([[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']]]])
Z([[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']]],[[2,'!'],[[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'isShowReturnBtn']],[[6],[[7],[3,'orderInfo']],[3,'isShowChangeBtn']]]]])
Z(z[14])
Z([3,'https://p0.meituan.net/travelcube/749ba714a47e5cef6c82835ff8d952491098.png'])
Z([[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']]])
Z([[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'isShowReturnBtn']],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'isShowChangeBtn']]]])
Z([[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'isShowChangeBtn']],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'isShowReturnBtn']]]])
Z([[2,'||'],[[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']],[[2,'&&'],[[6],[[7],[3,'orderInfo']],[3,'isShowReturnBtn']],[[6],[[7],[3,'orderInfo']],[3,'isShowChangeBtn']]]])
Z([3,'change-container'])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[14])
Z(z[51])
Z([3,'display: flex;'])
Z([[6],[[7],[3,'orderInfo']],[3,'isShowReturnBtn']])
Z([[6],[[7],[3,'orderInfo']],[3,'isShowChangeBtn']])
Z([[7],[3,'isToPayStatus']])
Z([3,'showPriceModelHandler'])
Z([3,'price-container'])
Z([3,'price-detail-icon'])
Z([3,'https://p1.meituan.net/travelcube/200ed4b112dc853d0c9f041c036d7d9a764.png'])
Z([[2,'&&'],[[7],[3,'modalData']],[[6],[[7],[3,'modalData']],[3,'isShow']]])
Z([3,'closePriceModal'])
Z([[7],[3,'modalData']])
Z([[7],[3,'orderInfo']])
Z([[2,'&&'],[[7],[3,'noticeModalData']],[[6],[[7],[3,'noticeModalData']],[3,'isShow']]])
Z([3,'closeNoticeModal'])
Z(z[27])
Z([[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']])
Z(z[43])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'changeOrderDeadLine']],[1,' 前']])
Z([3,'true'])
Z([[6],[[7],[3,'orderInfo']],[3,'departureStationInfo']])
Z([[2,'||'],[[6],[[7],[3,'orderInfo']],[3,'maxLimit']],[1,5]])
Z([[7],[3,'noticeModalData']])
Z([[6],[[7],[3,'orderInfo']],[3,'refundInformation']])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'returnTicketDeadLine']],[1,' 前']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'tabIndex']]])
Z([[7],[3,'tabIndex']])
Z([[2,'&&'],[[7],[3,'passengerModal']],[[6],[[7],[3,'passengerModal']],[3,'isShow']]])
Z([3,'closePassengerModal'])
Z([[7],[3,'passengerModal']])
Z(z[74])
Z([[2,'&&'],[[7],[3,'refundModalData']],[[6],[[7],[3,'refundModalData']],[3,'isShow']]])
Z([3,'refundRightBtnHandler'])
Z([[7],[3,'refundModalData']])
Z([3,'price-list'])
Z([[6],[[7],[3,'refundData']],[3,'payAmount']])
Z([[6],[[7],[3,'refundData']],[3,'noReturnAmount']])
Z([[6],[[7],[3,'refundData']],[3,'serviceFee']])
Z([3,'handleDetail'])
Z([3,'price-item-title'])
Z(z[42])
Z(z[14])
Z(z[51])
Z([[6],[[7],[3,'refundData']],[3,'returnChargeFee']])
Z(z[100])
Z(z[101])
Z(z[42])
Z(z[14])
Z(z[51])
Z([[6],[[7],[3,'refundData']],[3,'changeChargeFee']])
Z(z[100])
Z(z[101])
Z([3,'1'])
Z(z[14])
Z(z[51])
Z([[6],[[7],[3,'refundData']],[3,'refundInsurancePrice']])
Z([[2,'&&'],[[7],[3,'notRefundModalData']],[[6],[[7],[3,'notRefundModalData']],[3,'isShow']]])
Z([3,'hideNotRefundModal'])
Z([3,'rightNotRefundModal'])
Z([[7],[3,'notRefundModalData']])
Z([[2,'&&'],[[7],[3,'stationMobiles']],[[6],[[7],[3,'stationMobiles']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'changeScheduleFailModalData']],[[6],[[7],[3,'changeScheduleFailModalData']],[3,'isShow']]])
Z([3,'changeScheduleFailModalConfirm'])
Z([[7],[3,'changeScheduleFailMessage']])
Z([[7],[3,'changeScheduleFailModalData']])
Z([[7],[3,'departureStationNumber']])
Z([[7],[3,'showStationNumber']])
Z([[2,'&&'],[[7],[3,'scheduleTypeModalData']],[[6],[[7],[3,'scheduleTypeModalData']],[3,'isShow']]])
Z([3,'confirmScheduleType'])
Z(z[74])
Z([[6],[[7],[3,'orderInfo']],[3,'scheduleTypeMap']])
Z([[7],[3,'scheduleTypeModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_69=true;
var x=['./bus-miniprogram/pages/order-detail/components/train-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_69_1()
var b51=_n('view')
_rz(z,b51,'class',0,e,s,gg)
var o61=_v()
_(b51,o61)
if(_oz(z,1,e,s,gg)){o61.wxVkey=1
var hA2=_n('view')
_rz(z,hA2,'catchtap',2,e,s,gg)
var oB2=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(hA2,oB2)
_(o61,hA2)
}
var x71=_v()
_(b51,x71)
if(_oz(z,5,e,s,gg)){x71.wxVkey=1
}
var o81=_v()
_(b51,o81)
if(_oz(z,6,e,s,gg)){o81.wxVkey=1
var cC2=_n('alternative-coach-info')
_rz(z,cC2,'alternativeSchedule',7,e,s,gg)
_(o81,cC2)
}
var oD2=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(b51,oD2)
var lE2=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var aF2=_v()
_(lE2,aF2)
if(_oz(z,12,e,s,gg)){aF2.wxVkey=1
var eH2=_mz(z,'image',['catchtap',13,'class',1,'src',2],[],e,s,gg)
_(aF2,eH2)
}
var tG2=_v()
_(lE2,tG2)
if(_oz(z,16,e,s,gg)){tG2.wxVkey=1
var bI2=_n('view')
_rz(z,bI2,'class',17,e,s,gg)
var oJ2=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(bI2,oJ2)
var xK2=_mz(z,'image',['catchtap',20,'class',1,'src',2],[],e,s,gg)
_(bI2,xK2)
_(tG2,bI2)
}
aF2.wxXCkey=1
aF2.wxXCkey=3
tG2.wxXCkey=1
tG2.wxXCkey=3
_(b51,lE2)
var oL2=_n('view')
_rz(z,oL2,'class',23,e,s,gg)
var hO2=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(oL2,hO2)
var fM2=_v()
_(oL2,fM2)
if(_oz(z,26,e,s,gg)){fM2.wxVkey=1
var oP2=_mz(z,'view',['catchtap',27,'class',1],[],e,s,gg)
var cQ2=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(oP2,cQ2)
_(fM2,oP2)
}
var cN2=_v()
_(oL2,cN2)
if(_oz(z,31,e,s,gg)){cN2.wxVkey=1
var oR2=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(cN2,oR2)
}
fM2.wxXCkey=1
fM2.wxXCkey=3
cN2.wxXCkey=1
cN2.wxXCkey=3
_(b51,oL2)
var lS2=_mz(z,'view',['catchtap',34,'class',1],[],e,s,gg)
var aT2=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(lS2,aT2)
_(b51,lS2)
var tU2=_n('view')
_rz(z,tU2,'class',38,e,s,gg)
var eV2=_v()
_(tU2,eV2)
if(_oz(z,39,e,s,gg)){eV2.wxVkey=1
var oX2=_mz(z,'view',['catchtap',40,'class',1,'data-tab-index',2],[],e,s,gg)
var xY2=_v()
_(oX2,xY2)
if(_oz(z,43,e,s,gg)){xY2.wxVkey=1
}
var oZ2=_v()
_(oX2,oZ2)
if(_oz(z,44,e,s,gg)){oZ2.wxVkey=1
}
var f12=_v()
_(oX2,f12)
if(_oz(z,45,e,s,gg)){f12.wxVkey=1
}
var c22=_v()
_(oX2,c22)
if(_oz(z,46,e,s,gg)){c22.wxVkey=1
}
var h32=_v()
_(oX2,h32)
if(_oz(z,47,e,s,gg)){h32.wxVkey=1
}
var o42=_v()
_(oX2,o42)
if(_oz(z,48,e,s,gg)){o42.wxVkey=1
}
var c52=_v()
_(oX2,c52)
if(_oz(z,49,e,s,gg)){c52.wxVkey=1
var o62=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(c52,o62)
}
xY2.wxXCkey=1
oZ2.wxXCkey=1
f12.wxXCkey=1
c22.wxXCkey=1
h32.wxXCkey=1
o42.wxXCkey=1
c52.wxXCkey=1
c52.wxXCkey=3
_(eV2,oX2)
}
var bW2=_v()
_(tU2,bW2)
if(_oz(z,52,e,s,gg)){bW2.wxVkey=1
var l72=_v()
_(bW2,l72)
if(_oz(z,53,e,s,gg)){l72.wxVkey=1
}
var a82=_v()
_(bW2,a82)
if(_oz(z,54,e,s,gg)){a82.wxVkey=1
}
l72.wxXCkey=1
a82.wxXCkey=1
}
eV2.wxXCkey=1
eV2.wxXCkey=3
bW2.wxXCkey=1
_(b51,tU2)
var f91=_v()
_(b51,f91)
if(_oz(z,55,e,s,gg)){f91.wxVkey=1
var t92=_n('view')
_rz(z,t92,'class',56,e,s,gg)
var e02=_v()
_(t92,e02)
if(_oz(z,57,e,s,gg)){e02.wxVkey=1
var bA3=_mz(z,'view',['catchtap',58,'class',1,'data-tab-index',2],[],e,s,gg)
var oB3=_mz(z,'image',['class',61,'src',1],[],e,s,gg)
_(bA3,oB3)
_(e02,bA3)
}
var xC3=_n('view')
_rz(z,xC3,'style',63,e,s,gg)
var oD3=_v()
_(xC3,oD3)
if(_oz(z,64,e,s,gg)){oD3.wxVkey=1
}
var fE3=_v()
_(xC3,fE3)
if(_oz(z,65,e,s,gg)){fE3.wxVkey=1
}
oD3.wxXCkey=1
fE3.wxXCkey=1
_(t92,xC3)
e02.wxXCkey=1
e02.wxXCkey=3
_(f91,t92)
}
var c01=_v()
_(b51,c01)
if(_oz(z,66,e,s,gg)){c01.wxVkey=1
var cF3=_mz(z,'view',['catchtap',67,'class',1],[],e,s,gg)
var hG3=_mz(z,'image',['class',69,'src',1],[],e,s,gg)
_(cF3,hG3)
_(c01,cF3)
}
o61.wxXCkey=1
o61.wxXCkey=3
x71.wxXCkey=1
o81.wxXCkey=1
o81.wxXCkey=3
f91.wxXCkey=1
f91.wxXCkey=3
c01.wxXCkey=1
c01.wxXCkey=3
_(r,b51)
var oX1=_v()
_(r,oX1)
if(_oz(z,71,e,s,gg)){oX1.wxVkey=1
var oH3=_mz(z,'order-price-detail-modal',['bind:closePriceModal',72,'modalData',1,'orderInfo',2],[],e,s,gg)
_(oX1,oH3)
}
var cY1=_v()
_(r,cY1)
if(_oz(z,75,e,s,gg)){cY1.wxVkey=1
var cI3=_mz(z,'notice-modal',['bind:closeNoticeModal',76,'bind:goStationPage',1,'canChangeTicket',2,'canReturnTicket',3,'changeTicketTimeLimitTip',4,'closeNoticeModalByself',5,'departureStationInfo',6,'maxLimit',7,'noticeModalData',8,'refundInformation',9,'returnTicketTimeLimitTip',10,'scrollView',11,'tabIndex',12],[],e,s,gg)
_(cY1,cI3)
}
var oZ1=_v()
_(r,oZ1)
if(_oz(z,89,e,s,gg)){oZ1.wxVkey=1
var oJ3=_mz(z,'passengers',['bind:closePassengerModal',90,'modalData',1,'orderInfo',2],[],e,s,gg)
_(oZ1,oJ3)
}
var l11=_v()
_(r,l11)
if(_oz(z,93,e,s,gg)){l11.wxVkey=1
var lK3=_mz(z,'half-modal',['bind:hideModalHandler',94,'modalData',1],[],e,s,gg)
var aL3=_n('view')
_rz(z,aL3,'class',96,e,s,gg)
var tM3=_v()
_(aL3,tM3)
if(_oz(z,97,e,s,gg)){tM3.wxVkey=1
}
var eN3=_v()
_(aL3,eN3)
if(_oz(z,98,e,s,gg)){eN3.wxVkey=1
}
var bO3=_v()
_(aL3,bO3)
if(_oz(z,99,e,s,gg)){bO3.wxVkey=1
var fS3=_mz(z,'view',['catchtap',100,'class',1,'data-tab-index',2],[],e,s,gg)
var cT3=_mz(z,'image',['class',103,'src',1],[],e,s,gg)
_(fS3,cT3)
_(bO3,fS3)
}
var oP3=_v()
_(aL3,oP3)
if(_oz(z,105,e,s,gg)){oP3.wxVkey=1
var hU3=_mz(z,'view',['catchtap',106,'class',1,'data-tab-index',2],[],e,s,gg)
var oV3=_mz(z,'image',['class',109,'src',1],[],e,s,gg)
_(hU3,oV3)
_(oP3,hU3)
}
var xQ3=_v()
_(aL3,xQ3)
if(_oz(z,111,e,s,gg)){xQ3.wxVkey=1
var cW3=_mz(z,'view',['catchtap',112,'class',1,'data-tab-index',2],[],e,s,gg)
var oX3=_mz(z,'image',['class',115,'src',1],[],e,s,gg)
_(cW3,oX3)
_(xQ3,cW3)
}
var oR3=_v()
_(aL3,oR3)
if(_oz(z,117,e,s,gg)){oR3.wxVkey=1
}
tM3.wxXCkey=1
eN3.wxXCkey=1
bO3.wxXCkey=1
bO3.wxXCkey=3
oP3.wxXCkey=1
oP3.wxXCkey=3
xQ3.wxXCkey=1
xQ3.wxXCkey=3
oR3.wxXCkey=1
_(lK3,aL3)
_(l11,lK3)
}
var a21=_v()
_(r,a21)
if(_oz(z,118,e,s,gg)){a21.wxVkey=1
var lY3=_mz(z,'half-modal',['bind:hideModalHandler',119,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var aZ3=_v()
_(lY3,aZ3)
if(_oz(z,122,e,s,gg)){aZ3.wxVkey=1
}
aZ3.wxXCkey=1
_(a21,lY3)
}
var t31=_v()
_(r,t31)
if(_oz(z,123,e,s,gg)){t31.wxVkey=1
var t13=_mz(z,'change-schedule-fail-modal',['bind:changeScheduleFailModalConfirm',124,'changeScheduleFailMessage',1,'changeScheduleFailModalData',2,'departureStationNumber',3,'showStationNumber',4],[],e,s,gg)
_(t31,t13)
}
var e41=_v()
_(r,e41)
if(_oz(z,129,e,s,gg)){e41.wxVkey=1
var e23=_mz(z,'schedule-type-modal',['bind:confirmScheduleType',130,'item',1,'scheduleTypeMap',2,'scheduleTypeModalData',3],[],e,s,gg)
_(e41,e23)
}
oX1.wxXCkey=1
oX1.wxXCkey=3
cY1.wxXCkey=1
cY1.wxXCkey=3
oZ1.wxXCkey=1
oZ1.wxXCkey=3
l11.wxXCkey=1
l11.wxXCkey=3
a21.wxXCkey=1
a21.wxXCkey=3
t31.wxXCkey=1
t31.wxXCkey=3
e41.wxXCkey=1
e41.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/train-info/index.wxml'] = [$gwx72_XC_69, './bus-miniprogram/pages/order-detail/components/train-info/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/train-info/index.wxml'] = $gwx72_XC_69( './bus-miniprogram/pages/order-detail/components/train-info/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/train-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/train-info/index.js";define("bus-miniprogram/pages/order-detail/components/train-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../utils/util")),a=e(require("../../../../../npm/date-fns/format/index.js")),i=require("../../../../common/route"),n=e(require("../../../../common/lx")),o=e(require("../../order-status")),s=e(require("../../detail-api")),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),d=/、|，|\/|,|;|；/;Component({properties:{isChangeOrder:{type:Number,default:0},orderInfo:{type:Object,observer:function(){this.initTrainInfo()}},isShowRunTimeTips:{type:Boolean,default:!1}},options:{},data:{isIPX:t.default.isIphoneX(),busStartTimeStr:"",departureStationInfo:{},tabIndex:0,noticeModalData:{rightBtnText:"知道了",showCloseBtn:!0,isShow:!1,isTips:!0,isCatchClose:!0},modalData:{rightBtnText:"确认",modalTitle:"金额明细",isShow:!1,isTips:!0,isCatchClose:!0},paidTotalPrice:0,iscloseTips:!1,allPassenger:"",passengerModal:{rightBtnText:"知道了",modalTitle:"乘客信息",isShow:!1,isCatchClose:!0,showCloseBtn:!0},refundModalData:{modalTitle:"退票确认",isShow:!1,showCloseBtn:!0,isCatchClose:!0,slotStyle:"margin-bottom: 132rpx;"},isCounting:!1,confirmText:"确认退票（3s）",time:3,refundDetail:{},refundData:{},notRefundModalData:{modalTitle:"美团汽车票温馨提示",rightBtnText:"我知道了",isShow:!1,showCloseBtn:!0,isCatchClose:!0,slotStyle:"margin-bottom: 126rpx;",buttonStyle:"margin-bottom: 0;"},notRefundMsg:"",noRefundTip:"",stationMobiles:[],isToPayStatus:!1,isShowNavIcon:!1,isShowBusInfoTips:!1,alternativeSchedule:{},isFirstClick:!0,changeScheduleFailModalData:{modalTitle:"美团汽车票温馨提示",isShow:!1,showCloseBtn:!0,rightBtnText:"我知道了"},changeScheduleFailMessage:"",departureStationNumber:"",showStationNumber:!0,scheduleTypeText:"",scheduleTypeModalData:{modalTitle:"",isShow:!1,showCloseBtn:!0,rightBtnText:"我知道了"}},lifetimes:{ready:function(){this.dealWithShowBusInfoCount()}},pageLifetimes:{show:function(){this.dealWithShowBusInfoCount()}},methods:{initTrainInfo:function(){var e=this.data.orderInfo||{},i=e.departureStationInfo,n=void 0===i?{}:i,s=e.returnTicketDeadLine,r=e.changeOrderDeadLine,d=e.orderStatus,u=e.alternativeSchedule,l=void 0===u?{}:u,c=e.changeOrderFee,h=void 0===c?0:c,f=e.specialScheduleType,m=e.scheduleTypeMap,p=t.default.getBusStartTimeStr(this.data.orderInfo),g=this.initTotalPrice(),T=this.getAllPassengerName(),D=t.default.isValidStationInfo(n),S=(f&&f.split(",")||[]).map((function(e){return m[e].scheduleTypeMsg}));this.setData({busStartTimeStr:p,departureStationInfo:n,changeOrderDeadLine:(0,a.default)(r,"MM月DD日 HH:mm"),returnTicketDeadLine:(0,a.default)(s,"MM月DD日 HH:mm"),paidTotalPrice:(parseFloat(this.data.orderInfo.paidTotalPrice)+parseFloat(g)+parseFloat(h||0)).toFixed(2),allPassenger:T,isToPayStatus:o.default.TO_PAY!==d,isShowNavIcon:D,alternativeSchedule:l,departureStationNumber:n.phoneNumber||"",scheduleTypeText:S.join("/")}),this.closeDebounce()},initTotalPrice:function(){var e=this.data.orderInfo&&this.data.orderInfo.xOrderInfoVoList;return e&&e.reduce((function(e,t){return e+parseFloat(t.totalPrice)}),0)||0},getAllPassengerName:function(){var e=this.data.orderInfo.ticketVoList||[];return e&&e.length?e.reduce((function(e,t,a){return e||0!==a?"".concat(e,"、").concat(t&&t.passengerName||""):"".concat(t&&t.passengerName||"")}),""):""},dealWithShowBusInfoCount:function(){var e=this,a=this.data.orderInfo.departureStationInfo,i=void 0===a?{}:a,n=t.default.isValidStationInfo(i),o=!1;n&&(o=!0),this.setData({isShowBusInfoTips:o},(function(){n&&o&&setTimeout((function(){e.setData({isShowBusInfoTips:!1})}),3e3)})),this.closeDebounce()},showPriceModelHandler:function(){this.setData({modalData:Object.assign(this.data.modalData,{isShow:!0})})},closePriceModal:function(){this.setData({modalData:Object.assign(this.data.modalData,{isShow:!1})})},showNoticeModal:function(e){var t=(e.currentTarget&&e.currentTarget.dataset).tabIndex,a=void 0===t?0:t;this.setData({tabIndex:a}),this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!0})})},closeNoticeModal:function(){this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!1})})},handleDetail:function(e){this.handlerRefundDetail(),this.showNoticeModal(e),n.default.trafficModuleClick("b_traffic_mp9epr4g_mc")},showRunTimeTips:function(){this.triggerEvent("changeRunTimeTips")},jumpNavPage:function(){var e=this.data.orderInfo,t=e.departureStationInfo,a=void 0===t?{}:t,o=e.arrivalStationInfo,s=void 0===o?{}:o;n.default.trafficModuleClick("b_traffic_lvyiilsn_mc"),(0,i.goStationPage)(a,s)},openPassengerModal:function(){this.setData({passengerModal:Object.assign(this.data.passengerModal,{isShow:!0})})},closePassengerModal:function(){this.setData({passengerModal:Object.assign(this.data.passengerModal,{isShow:!1})})},showRefundDetail:function(){var e=this,t=this.data.orderInfo.orderId;n.default.trafficModuleClick("b_traffic_deg2z9py_mc"),r.showToast({title:"",icon:"loading",mask:!0,duration:1e4}),s.default.preRefund(t).then((function(t){r.hideToast();var a=t.data.stationMobile;if(t&&t.msg&&0!==t.status)return e.setData({notRefundMsg:t.msg||"抱歉，该车次不支持退票。",noRefundTip:t.data&&t.data.stationMobilePreTip||"如有任何问题，可联系车站咨询，车站联系电话："}),a&&e.setData({stationMobiles:a.split(d)}),n.default.trafficModuleView("b_traffic_z0k1ok0o_mv"),void e.handleNotRefundModal();var i=t.data,o=i.preRefundAmountTips,s=i.preRefundAmount,u=i.payAmount,l=i.noReturnAmountTitle,c=i.noReturnAmount,h=i.serviceFeeTips,f=i.serviceFee,m=i.returnChargeFeeTips,p=i.returnChargeFee,g=i.noReturnCouponAmount,T=i.returnFeeDescList,D=i.changeChargeFee,S=i.changeChargeFeeTips,M=i.noReturnAmountTips,b=i.refundInsurancePrice,C=i.refundInsurancePriceTips;e.setData({refundData:{preRefundAmountTips:o,preRefundAmount:s,payAmount:u,noReturnAmountTitle:l,noReturnAmount:c,serviceFeeTips:h,serviceFee:f,returnChargeFeeTips:m,returnChargeFee:p,noReturnCouponAmount:g,returnFeeDescList:T,changeChargeFee:D,changeChargeFeeTips:S,noReturnAmountTips:M,refundInsurancePrice:b,refundInsurancePriceTips:C}}),e.handlerRefundDetail(),e.setData({isCounting:!0,confirmText:"确认退票（3s）"}),clearInterval(e.timer),e.timer=setInterval((function(){var t=e.data.time;t--,e.setData({time:t,confirmText:"确认退票（".concat(t,"s）")}),t<=0&&(clearInterval(e.timer),e.setData({confirmText:"确认退票",time:3,isCounting:!1}))}),1e3),n.default.trafficModuleView("b_traffic_lti9rfjq_mv")})).catch((function(){r.hideToast(),r.showToast({title:"发起退票失败，建议您稍后再试",icon:"none",duration:2500})}))},call:function(e){var t=(e.currentTarget&&e.currentTarget.dataset).number;r.makePhoneCall({phoneNumber:t||""})},refundRightBtnHandler:function(){n.default.trafficModuleClick("b_traffic_2rjn41c4_mc"),clearInterval(this.timer),this.setData({time:3}),this.handlerRefundDetail()},handlerRefundDetail:function(){this.setData({refundModalData:Object.assign(this.data.refundModalData,{isShow:!this.data.refundModalData.isShow})})},rightNotRefundModal:function(){n.default.trafficModuleClick("b_traffic_anhl5uns_mc"),this.handleNotRefundModal()},hideNotRefundModal:function(){n.default.trafficModuleClick("b_traffic_4qrwp4wk_mc"),this.handleNotRefundModal()},handleNotRefundModal:function(){this.setData({notRefundModalData:Object.assign(this.data.notRefundModalData,{isShow:!this.data.notRefundModalData.isShow})})},gotoRefundDebounce:function(){var e=this;this.data.isFirstClick&&this.setData({isFirstClick:!1},(function(){e.gotoRefund()}))},closeDebounce:function(){this.setData({isFirstClick:!0})},gotoRefund:function(){var e=this,t=this.data.orderInfo.orderId,a=this.data.refundData.returnChargeFee,i=this.data.refundData.preRefundAmount;n.default.trafficModuleClick("b_traffic_rh0rot9e_mc"),this.refundRightBtnHandler(),s.default.refundTicket({orderId:t,preReturnChargeFee:a,preRefundFee:i}).then((function(){r.showToast({title:"已确认退票，请耐心等待退票结果",icon:"none",duration:2e3}),e.triggerEvent("refreshorder",{},{}),e.closeDebounce()})).catch((function(){r.showToast({title:"网络错误，请稍后再试",icon:"none",duration:2e3}),e.closeDebounce()}))},changeScheduleDebounce:function(){var e=this;this.data.isFirstClick&&this.setData({isFirstClick:!1},(function(){e.changeSchedule()}))},changeSchedule:function(){var e=this;n.default.trafficModuleClick("b_traffic_lm2mvi07_mc");var t=this.data.orderInfo,o=t.orderId,r=t.departureCityName,d=t.departureStationName,u=t.arrivalCityName,l=t.arrivalStationName,c=t.departureTime;s.default.changeCheck({orderId:o}).then((function(t){0!==t.status?(e.setData({showStationNumber:100010!==t.status&&100011!==t.status,changeScheduleFailMessage:t.msg||"车站系统繁忙，请稍后再试",changeScheduleFailModalData:Object.assign(e.data.changeScheduleFailModalData,{isShow:!0})}),e.closeDebounce()):(n.default.trafficTag({oderdetail_bus:{bid:"b_traffic_lm2mvi07_mc"}}),(0,i.goListPage)({orderId:o,departureCityName:r,departureStationName:d,arrivalCityName:u,arrivalStationName:l,startDate:(0,a.default)(new Date(parseInt(c)),"YYYY-MM-DD"),isFromChangeSchedule:!0}),e.closeDebounce())})).catch((function(){e.setData({changeScheduleFailMessage:"车站系统繁忙，请稍后再试",changeScheduleFailModalData:Object.assign(e.data.changeScheduleFailModalData,{isShow:!0})}),e.closeDebounce()}))},changeScheduleFailModalConfirm:function(){this.setData({changeScheduleFailModalData:Object.assign(this.data.changeScheduleFailModalData,{isShow:!1})})},clickScheduleType:function(){this.setData({scheduleTypeModalData:Object.assign(this.data.scheduleTypeModalData,{isShow:!0,modalTitle:this.data.scheduleTypeText})}),n.default.trafficModuleView("b_traffic_3sziddqy_mv",{bus_type:this.data.scheduleTypeText.split("/").join(",")})},confirmScheduleType:function(){var e=this;r.nextTick((function(){e.setData({scheduleTypeModalData:Object.assign(e.data.scheduleTypeModalData,{isShow:!1})})}))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/train-info/index.js'});require("bus-miniprogram/pages/order-detail/components/train-info/index.js");$gwx72_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_70 || [];
function gz$gwx72_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tripHelperLength']])
Z([3,'trip-helper'])
Z([a,[3,'helper-container '],[[2,'?:'],[[2,'&&'],[[7],[3,'progressBarList']],[[6],[[7],[3,'progressBarList']],[3,'length']]],[1,''],[1,'alone']]])
Z([3,'helper-logo'])
Z([3,'https://p0.meituan.net/travelcube/9641a167079824e9a2f93bd8a7327ed93483.png'])
Z([3,'tripHelper'])
Z([[7],[3,'tripHelperList']])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'tripHelperLength']],[1,1]])
Z([[9],[[9],[[9],[[8],'tripHelper',[[7],[3,'tripHelper']]],[[8],'TRIP_HELPER_TYPE',[[7],[3,'TRIP_HELPER_TYPE']]]],[[8],'TRIP_HELPER_BTN_TYPE',[[7],[3,'TRIP_HELPER_BTN_TYPE']]]],[[8],'tripHelperLength',[[7],[3,'tripHelperLength']]]])
Z([3,'helper-content'])
Z([[2,'>'],[[7],[3,'tripHelperLength']],[1,1]])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[9])
Z(z[10])
Z([[2,'&&'],[[7],[3,'progressBarList']],[[6],[[7],[3,'progressBarList']],[3,'length']]])
Z([3,'item'])
Z([[7],[3,'progressBarList']])
Z(z[7])
Z([3,'bar-item-icon'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'isHighlight']],[1,'1']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'currentSelect']],[1,'1']]])
Z([3,'bar-dot-green'])
Z([3,'https://p0.meituan.net/travelcube/71891d4653df187a3c60254e73e27ec3944.png'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'currentSelect']],[1,'1']])
Z([3,'bar-dot-select'])
Z([3,'https://p0.meituan.net/travelcube/82bdc9b9c70c5c57dcfdd7ba4e61eeaf1532.png'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'isHighlight']],[1,'1']],[[2,'!=='],[[6],[[7],[3,'item']],[3,'currentSelect']],[1,'1']]])
Z([[2,'&&'],[[7],[3,'noticeModalData']],[[6],[[7],[3,'noticeModalData']],[3,'isShow']]])
Z([3,'closeNoticeModal'])
Z([3,'jumpNavPage'])
Z([[6],[[7],[3,'orderInfo']],[3,'canChangeOrder']])
Z([[6],[[7],[3,'orderInfo']],[3,'canReturnTicket']])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'changeOrderDeadLine']],[1,' 前']])
Z([3,'true'])
Z([[6],[[7],[3,'orderInfo']],[3,'departureStationInfo']])
Z([[2,'||'],[[6],[[7],[3,'orderInfo']],[3,'maxLimit']],[1,5]])
Z([[7],[3,'noticeModalData']])
Z([[6],[[7],[3,'orderInfo']],[3,'refundInformation']])
Z([[2,'+'],[[6],[[7],[3,'orderInfo']],[3,'returnTicketDeadLine']],[1,' 前']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'tabIndex']]])
Z([[7],[3,'tabIndex']])
Z([[2,'&&'],[[7],[3,'refundDetailModalData']],[[6],[[7],[3,'refundDetailModalData']],[3,'isShow']]])
Z([3,'handleRefundDetailModal'])
Z(z[44])
Z([[7],[3,'refundDetailModalData']])
Z(z[35])
Z([1,true])
Z([a,[3,'max-height: calc(100vh - '],[[2,'||'],[[7],[3,'statusBarHeight']],[1,'25']],[3,'px - 111px - '],[[2,'||'],[[7],[3,'feedBottom']],[1,'18']],[3,'px)']])
Z([3,'handleDetail'])
Z([3,'desc-detail'])
Z([3,'desc-icon'])
Z([3,'https://p0.meituan.net/travelcube/749ba714a47e5cef6c82835ff8d952491098.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_70=true;
var x=['./bus-miniprogram/pages/order-detail/components/trip-helper/index.wxml','./helper.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_70_1()
var o43=e_[x[0]].i
_ai(o43,x[1],e_,x[0],1,1)
var x53=_v()
_(r,x53)
if(_oz(z,0,e,s,gg)){x53.wxVkey=1
var o63=_n('view')
_rz(z,o63,'class',1,e,s,gg)
var o03=_n('view')
_rz(z,o03,'class',2,e,s,gg)
var oB4=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o03,oB4)
var lC4=_v()
_(o03,lC4)
var aD4=function(eF4,tE4,bG4,gg){
var xI4=_v()
_(bG4,xI4)
if(_oz(z,8,eF4,tE4,gg)){xI4.wxVkey=1
var oJ4=_v()
_(xI4,oJ4)
var fK4=_oz(z,10,eF4,tE4,gg)
var cL4=_gd(x[0],fK4,e_,d_)
if(cL4){
var hM4=_1z(z,9,eF4,tE4,gg) || {}
var cur_globalf=gg.f
oJ4.wxXCkey=3
cL4(hM4,hM4,oJ4,gg)
gg.f=cur_globalf
}
else _w(fK4,x[0],1,487)
}
xI4.wxXCkey=1
return bG4
}
lC4.wxXCkey=2
_2z(z,6,aD4,e,s,gg,lC4,'tripHelper','index','index')
var cA4=_v()
_(o03,cA4)
if(_oz(z,11,e,s,gg)){cA4.wxVkey=1
var oN4=_v()
_(cA4,oN4)
var cO4=function(lQ4,oP4,aR4,gg){
var eT4=_v()
_(aR4,eT4)
var bU4=_oz(z,16,lQ4,oP4,gg)
var oV4=_gd(x[0],bU4,e_,d_)
if(oV4){
var xW4=_1z(z,15,lQ4,oP4,gg) || {}
var cur_globalf=gg.f
eT4.wxXCkey=3
oV4(xW4,xW4,eT4,gg)
gg.f=cur_globalf
}
else _w(bU4,x[0],1,880)
return aR4
}
oN4.wxXCkey=2
_2z(z,13,cO4,e,s,gg,oN4,'tripHelper','index','index')
}
cA4.wxXCkey=1
_(o63,o03)
var f73=_v()
_(o63,f73)
if(_oz(z,17,e,s,gg)){f73.wxVkey=1
var oX4=_v()
_(f73,oX4)
var fY4=function(h14,cZ4,o24,gg){
var o44=_n('view')
_rz(z,o44,'class',21,h14,cZ4,gg)
var l54=_v()
_(o44,l54)
if(_oz(z,22,h14,cZ4,gg)){l54.wxVkey=1
var e84=_mz(z,'image',['class',23,'src',1],[],h14,cZ4,gg)
_(l54,e84)
}
var a64=_v()
_(o44,a64)
if(_oz(z,25,h14,cZ4,gg)){a64.wxVkey=1
var b94=_mz(z,'image',['class',26,'src',1],[],h14,cZ4,gg)
_(a64,b94)
}
var t74=_v()
_(o44,t74)
if(_oz(z,28,h14,cZ4,gg)){t74.wxVkey=1
}
l54.wxXCkey=1
l54.wxXCkey=3
a64.wxXCkey=1
a64.wxXCkey=3
t74.wxXCkey=1
_(o24,o44)
return o24
}
oX4.wxXCkey=4
_2z(z,19,fY4,e,s,gg,oX4,'item','index','index')
}
var c83=_v()
_(o63,c83)
if(_oz(z,29,e,s,gg)){c83.wxVkey=1
var o04=_mz(z,'notice-modal',['bind:closeNoticeModal',30,'bind:goStationPage',1,'canChangeTicket',2,'canReturnTicket',3,'changeTicketTimeLimitTip',4,'closeNoticeModalByself',5,'departureStationInfo',6,'maxLimit',7,'noticeModalData',8,'refundInformation',9,'returnTicketTimeLimitTip',10,'scrollView',11,'tabIndex',12],[],e,s,gg)
_(c83,o04)
}
var h93=_v()
_(o63,h93)
if(_oz(z,43,e,s,gg)){h93.wxVkey=1
var xA5=_mz(z,'half-modal',['bind:hideModalHandler',44,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var oB5=_mz(z,'scroll-view',['scrollY',47,'showScrollbar',1,'style',2],[],e,s,gg)
var fC5=_mz(z,'view',['catchtap',50,'class',1],[],e,s,gg)
var cD5=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(fC5,cD5)
_(oB5,fC5)
_(xA5,oB5)
_(h93,xA5)
}
f73.wxXCkey=1
f73.wxXCkey=3
c83.wxXCkey=1
c83.wxXCkey=3
h93.wxXCkey=1
h93.wxXCkey=3
_(x53,o63)
}
x53.wxXCkey=1
x53.wxXCkey=3
o43.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/trip-helper/index.wxml'] = [$gwx72_XC_70, './bus-miniprogram/pages/order-detail/components/trip-helper/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/trip-helper/index.wxml'] = $gwx72_XC_70( './bus-miniprogram/pages/order-detail/components/trip-helper/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/trip-helper/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/trip-helper/index.js";define("bus-miniprogram/pages/order-detail/components/trip-helper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../common/route"),i=t(require("../../../../common/lx")),a=t(require("../../detail-api")),r=require("../../../../utils/tools"),o=t(require("../../../../utils/util")),n=require("../../../../config/business"),s=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{orderInfo:{type:Object,observer:function(){this.initInfo()}}},lifetimes:{ready:function(){this.getNavigationHeight();var t=this.data,e=t.tripHelperList,a=void 0===e?[]:e,r=t.orderInfo,o=void 0===r?{}:r;a.forEach((function(t){t&&t.btnType===n.TRIP_HELPER_BTN_TYPE.URGE_RETURN_TICKET&&i.default.trafficModuleView("b_traffic_v5kth25i_mv",{status:0}),t&&t.btnType===n.TRIP_HELPER_BTN_TYPE.REFUND_MONEY_DETAIL&&i.default.trafficModuleView("b_traffic_v5kth25i_mv",{status:1}),t&&t.tripHelperType===n.TRIP_HELPER_TYPE.EPIDEMIC_POLICY&&i.default.trafficModuleView("b_traffic_ry4g986s_mv",{order_id:o.orderId})}))}},data:{TRIP_HELPER_TYPE:n.TRIP_HELPER_TYPE,TRIP_HELPER_BTN_TYPE:n.TRIP_HELPER_BTN_TYPE,feedBottom:o.default.isIphoneX()?"34":"18",statusBarHeight:"",noticeModalData:{rightBtnText:"知道了",showCloseBtn:!0,isShow:!1,isTips:!0,isCatchClose:!0},tabIndex:0,refundDetailModalData:{modalTitle:"退款明细",rightBtnText:"我知道了",isShow:!1,showCloseBtn:!0,isCatchClose:!0,style:"background: rgba(245,245,245,1);",slotStyle:"margin-bottom: 126rpx; max-height: 100vh;",buttonListStyle:"background-color: #F5F5F5;",buttonStyle:"margin-bottom: 0;"},refundDetail:{},tripHelperList:[],progressBarList:[]},methods:{initInfo:function(){var t=this.data.orderInfo,e=t.tripHelper,i=void 0===e?[]:e,a=t.refundDetailList,r=[];if(i){var o=i.find((function(t){return t.progressBarList&&t.progressBarList.length}));r=o&&o.progressBarList||[]}this.setData({progressBarList:r,tripHelperList:i,tripHelperLength:i&&i.length,refundDetail:a})},getNavigationHeight:function(){var t=(0,r.getNavigationHeight)().statusBarHeight;this.setData({statusBarHeight:t})},handleNoticeModal:function(){i.default.trafficModuleClick("b_traffic_cjht0ctg_mc"),this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!this.data.noticeModalData.isShow})})},closeNoticeModal:function(){this.setData({noticeModalData:Object.assign(this.data.noticeModalData,{isShow:!1})})},jumpNavPage:function(){var t=this.data.orderInfo,a=t.departureStationInfo,r=void 0===a?{}:a,o=t.arrivalStationInfo,n=void 0===o?{}:o;i.default.trafficModuleClick("b_traffic_lvyiilsn_mc"),(0,e.goStationPage)(r,n)},handleRushTicket:function(t){var e=this;i.default.trafficModuleClick("b_traffic_v5kth25i_mc",{status:0});var r=this.data.orderInfo.orderId,o=(t.currentTarget&&t.currentTarget.dataset||{}).returnOrderId;a.default.rushTicket(r,o).then((function(){s.showModal({title:"提示",content:"我们已收到您的催促请求，将会为您优先解决退票问题。",showCancel:!1,confirmText:"我知道了"}),e.triggerEvent("refreshorder",{},{})})).catch((function(){s.showToast({title:"网络异常，请稍后再试",icon:"none",duration:2500}),e.triggerEvent("refreshorder",{},{})}))},handleIssueTicket:function(){var t=this,e=this.data.orderInfo.orderId;a.default.issueTicket(e).then((function(){s.showModal({title:"提示",content:"将为您优先出票，请耐心等待",showCancel:!1,confirmText:"我知道了"}),t.triggerEvent("refreshorder",{},{})})).catch((function(){s.showToast({title:"网络异常，请稍后再试",icon:"none",duration:2500}),t.triggerEvent("refreshorder",{},{})}))},handleRefundDetailModal:function(){i.default.trafficModuleClick("b_traffic_v5kth25i_mc",{status:1}),this.setData({refundDetailModalData:Object.assign(this.data.refundDetailModalData,{isShow:!this.data.refundDetailModalData.isShow})})},handleDetail:function(){this.handleRefundDetailModal(),this.handleNoticeModal()},handleEpidemicPolicyModal:function(){var t=this.data.orderInfo,e=void 0===t?{}:t;i.default.trafficModuleClick("b_traffic_ry4g986s_mc",{order_id:e.orderId}),this.triggerEvent("handleEpidemicPolicyModal")}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/trip-helper/index.js'});require("bus-miniprogram/pages/order-detail/components/trip-helper/index.js");$gwx72_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_71 || [];
function gz$gwx72_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRunTimeTips'])
Z([3,'order-detail-page'])
Z([[2,'?:'],[[7],[3,'isMMP']],[1,''],[1,'background-color: #F6F6F6;']])
Z([3,'backToPage'])
Z([[7],[3,'headerData']])
Z([[7],[3,'orderInfo']])
Z([[2,'?:'],[[7],[3,'canScroll']],[1,'bus-order-detail-container'],[1,'bus-order-detail-container scroll-hidden']])
Z([a,[3,'margin-top: '],[[7],[3,'navigationHeight']],[3,'px']])
Z([[7],[3,'countdownStr']])
Z(z[5])
Z(z[5])
Z([3,'showEdidemicPolicyModal'])
Z([3,'fetchOrder'])
Z(z[5])
Z(z[5])
Z([3,'changeRunTimeTips'])
Z(z[12])
Z([[6],[[7],[3,'orderInfo']],[3,'isChangeOrder']])
Z([[7],[3,'isShowRunTimeTips']])
Z(z[5])
Z([3,'getPageFrom'])
Z(z[5])
Z([[6],[[7],[3,'bannerList']],[3,'length']])
Z([[7],[3,'bannerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpSuccess']])
Z([[6],[[7],[3,'orderInfo']],[3,'intelligentCustomerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpUrl']])
Z(z[12])
Z(z[5])
Z(z[5])
Z(z[12])
Z(z[5])
Z([[7],[3,'isShowCouponDialog']])
Z([3,'closeDialog'])
Z(z[32])
Z([3,'share-envelope'])
Z([3,'https://p1.meituan.net/travelcube/8a94d4e0ede92c4c294f62571bf32f0c392938.png'])
Z([[2,'&&'],[[7],[3,'isNoData']],[[2,'!'],[[7],[3,'orderInfo']]]])
Z([3,'no-data'])
Z([[7],[3,'isShowTicketMachineModal']])
Z([3,'closeTicketMachineModal'])
Z(z[39])
Z([[7],[3,'ticketMachineVoucherList']])
Z([[2,'&&'],[[7],[3,'epidemicPolicyModalData']],[[6],[[7],[3,'epidemicPolicyModalData']],[3,'isShow']]])
Z([3,'closePolicyModal'])
Z([[7],[3,'epidemicPolicyInfo']])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'epidemicPolicyTabIndex']]])
Z([[7],[3,'epidemicPolicyTabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_71=true;
var x=['./bus-miniprogram/pages/order-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_71_1()
var oF5=_mz(z,'view',['bindtouchstart',0,'class',1,'style',1],[],e,s,gg)
var bM5=_mz(z,'custom-navigation',['bind:navigateBack',3,'headerData',1],[],e,s,gg)
_(oF5,bM5)
var cG5=_v()
_(oF5,cG5)
if(_oz(z,5,e,s,gg)){cG5.wxVkey=1
var oN5=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var fQ5=_mz(z,'status-tips',['countdownStr',8,'orderInfo',1],[],e,s,gg)
_(oN5,fQ5)
var cR5=_n('announcement')
_rz(z,cR5,'orderInfo',10,e,s,gg)
_(oN5,cR5)
var hS5=_mz(z,'trip-helper',['bind:handleEpidemicPolicyModal',11,'bind:refreshorder',1,'orderInfo',2],[],e,s,gg)
_(oN5,hS5)
var oT5=_n('collect-ticket')
_rz(z,oT5,'orderInfo',14,e,s,gg)
_(oN5,oT5)
var cU5=_mz(z,'train-info',['bind:changeRunTimeTips',15,'bind:refreshorder',1,'isChangeOrder',2,'isShowRunTimeTips',3,'orderInfo',4],[],e,s,gg)
_(oN5,cU5)
var oV5=_mz(z,'rebook-ticket',['bind:getPageFrom',20,'orderInfo',1],[],e,s,gg)
_(oN5,oV5)
var xO5=_v()
_(oN5,xO5)
if(_oz(z,22,e,s,gg)){xO5.wxVkey=1
var lW5=_n('banner')
_rz(z,lW5,'bannerList',23,e,s,gg)
_(xO5,lW5)
}
var oP5=_v()
_(oN5,oP5)
if(_oz(z,24,e,s,gg)){oP5.wxVkey=1
var aX5=_mz(z,'custom-service',['faqList',25,'helpUrl',1],[],e,s,gg)
_(oP5,aX5)
}
var tY5=_mz(z,'cancel-order',['bind:refreshorder',27,'orderInfo',1],[],e,s,gg)
_(oN5,tY5)
var eZ5=_n('meituan-logo')
_(oN5,eZ5)
xO5.wxXCkey=1
xO5.wxXCkey=3
oP5.wxXCkey=1
oP5.wxXCkey=3
_(cG5,oN5)
}
var oH5=_v()
_(oF5,oH5)
if(_oz(z,29,e,s,gg)){oH5.wxVkey=1
var b15=_mz(z,'bottom-btn',['bind:refreshorder',30,'orderInfo',1],[],e,s,gg)
_(oH5,b15)
}
var lI5=_v()
_(oF5,lI5)
if(_oz(z,32,e,s,gg)){lI5.wxVkey=1
var o25=_mz(z,'voucher-dialog',['bind:closeDialog',33,'isShow',1],[],e,s,gg)
var x35=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(o25,x35)
_(lI5,o25)
}
var aJ5=_v()
_(oF5,aJ5)
if(_oz(z,37,e,s,gg)){aJ5.wxVkey=1
var o45=_n('no-data')
_rz(z,o45,'id',38,e,s,gg)
_(aJ5,o45)
}
var tK5=_v()
_(oF5,tK5)
if(_oz(z,39,e,s,gg)){tK5.wxVkey=1
var f55=_mz(z,'ticket-machine-voucher',['bind:closeTicketMachineModal',40,'isShow',1,'list',2],[],e,s,gg)
_(tK5,f55)
}
var eL5=_v()
_(oF5,eL5)
if(_oz(z,43,e,s,gg)){eL5.wxVkey=1
var c65=_mz(z,'epidemic-policy-notice',['bind:closePolicyModal',44,'epidemicPolicyInfo',1,'epidemicPolicyModalData',2,'scrollView',3,'tabIndex',4],[],e,s,gg)
_(eL5,c65)
}
cG5.wxXCkey=1
cG5.wxXCkey=3
oH5.wxXCkey=1
oH5.wxXCkey=3
lI5.wxXCkey=1
lI5.wxXCkey=3
aJ5.wxXCkey=1
aJ5.wxXCkey=3
tK5.wxXCkey=1
tK5.wxXCkey=3
eL5.wxXCkey=1
eL5.wxXCkey=3
_(r,oF5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = [$gwx72_XC_71, './bus-miniprogram/pages/order-detail/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = $gwx72_XC_71( './bus-miniprogram/pages/order-detail/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/index.js";define("bus-miniprogram/pages/order-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),o=e(require("./detail-api")),n=e(require("../../common/lx")),c=require("../../common/account"),s=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),d=e(require("../../utils/page")),u=require("../../utils/tools"),f=e(require("./js/compatible-wx-mmp")),l=e(require("./order-status")),h=require("../../config/business"),m=e(require("../../utils/util")),p=e(require("../../config/env")),_=require("../../config/project"),g=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),b=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,I=null,T=0,w=null;(0,d.default)(Object.assign({data:{headerData:{showTitle:!0,title:"",isShowLeftArrow:!0,theme:"rgba(247, 247, 247, 0)",customBack:!0},navigationHeight:(0,u.getNavigationHeight)().navigationHeight,orderInfo:null,isNoData:!1,query:{},statusTips:{},countdownStr:"",isInit:!0,freeOrderInfo:null,currentCity:null,bannerList:[],freeTicketModal:{isShow:!1,showCloseBtn:!1},isShowCouponDialog:!1,fromSource:"",pageFrom:"",isOrderProcess:"",isShowTicketMachineModal:!1,ticketMachineVoucherList:[],canScroll:!0,isMMP:p.default.context.isMMP,epidemicPolicyModalData:{isShow:!1,isNeedReqLx:!0,showCloseBtn:!0,hideBottomBtn:!0,slotStyle:"margin-bottom: 0; overflow-y: hidden; max-height: 70vh; padding-bottom: ".concat(m.default.isIphoneX()?"92rpx":"24rpx")},epidemicPolicyTabIndex:0,epidemicPolicyInfo:null,isShowRunTimeTips:!1},onLoad:function(e){this.setData({query:e,fromSource:e.fromSource||"",isOrderProcess:e.isOrderProcess||!1}),p.default.context.isMMP||this.setData(r({},"headerData.theme","rgba(247, 247, 247, 1)"))},onShow:function(){var e=this;return s.default.on("modalShowChange",this.modalShowChange),(0,c.checkAccount)().then((function(){e.data.pageFrom!==_.CITY_URL&&e.data.pageFrom!==_.CALENDAR_URL&&e.fetchOrder(!0),e.setData({pageFrom:""})}))},onHide:function(){this.timer&&clearTimeout(this.timer),s.default.off("modalShowChange",this.modalShowChange)},onUnload:function(){"traffic_order_list"===this.data.fromSource&&s.default.emit("traffic_reopen_order_list"),this.timer&&clearTimeout(this.timer)},onPageScroll:function(e){var t=e.scrollTop;this.setData(r({},"headerData.theme","rgba(247, 247, 247, ".concat(t/100,")")))},modalShowChange:function(e){this.setData({canScroll:!e})},getPageFrom:function(e){this.setData({pageFrom:e.detail})},onPullDownRefresh:function(){g.stopPullDownRefresh(),this.fetchOrder()},onShareAppMessage:function(e){return this.goShare(e)},formatTime:function(e,t){var i=e,a=t;return i<10&&(i="0"+(i<0?0:i)),a<10&&(a="0"+(a<0?0:a)),i+":"+a},updateCountDownStr:function(e){var t=this,i=e.replace(/-/g,"/"),a=new Date(i).getTime(),r=(new Date).getTime(),o=parseInt((a-r)/1e3),n=parseInt(o/60),c=this.formatTime(n,o-60*n);if(this.setData({countdownStr:c}),"00:00"===c&&(clearInterval(I),T<1)){g.showLoading({title:""});var s=setTimeout((function(){t.fetchOrder(),g.hideLoading(),clearTimeout(s)}),3e3);T++}},showEdidemicPolicyModal:function(){w=Date.now();var e=this.data.orderInfo||{},t=e.departureCityName,i=e.arrivalCityName,a=e.departureTime;n.default.trafficModuleView("b_traffic_csxbzhl7_mv",{arrive_name:i,depart_time:m.default.formatTime(a,"yyyy-MM-dd"),depart_name:t}),this.setData({epidemicPolicyModalData:Object.assign(this.data.epidemicPolicyModalData,{isShow:!0})})},closePolicyModal:function(){var e=this,t=this.data.orderInfo||{},i=t.departureCityName,a=t.arrivalCityName,r=t.departureTime;n.default.trafficModuleView("b_traffic_lbe0k6rq_mv",{exposure_duration:w?Date.now()-w:"",arrive_name:a,depart_time:m.default.formatTime(r,"yyyy-MM-dd"),depart_name:i}),g.nextTick((function(){e.setData({epidemicPolicyModalData:Object.assign(e.data.epidemicPolicyModalData,{isShow:!1})})}))},initEpidemicPolicyModal:function(){var e=this.data.orderInfo||{},t=e.orderId,i=e.resourceNiche;(this.setData({epidemicPolicyInfo:i.preventionInfo||{}}),t&&!this.data.isOrderProcess)&&((0,u.initEpidemicPolicyModalPopUp)(h.EPIDEMIC_POLICY_POP_HISTORY.ORDER_DETAIL_PAGE,i,t)&&this.showEdidemicPolicyModal())},fetchOrder:function(e){var t=this;return a(i().mark((function a(){var r,c,s,d,u,p,_;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(r=f.default.getSystemParams(),c=t.data,s=c.query,d=c.isInit,u=s&&s.isNeedFetchVoucher,p=t.data.currentCity||{},t.data.currentCity){i.next=16;break}return _="",i.prev=6,i.next=9,m.default.getSelectedCityInfo(h.TokenScene.ORDER_DETAIL_GET_CITY_INFO);case 9:_=i.sent,i.next=14;break;case 12:i.prev=12,i.t0=i.catch(6);case 14:p=_,t.setData({currentCity:_});case 16:return i.abrupt("return",o.default.getOrder(s.orderId,e,String(p.id),r).then((function(e){if(e){d&&n.default.trafficPageView("oderdetail_bus",{custom:{order_st:e.orderStatusName}}),e.orderStatus===l.default.TO_PAY&&e.payTimeoutTime&&(t.updateCountDownStr(e.payTimeoutTime),clearInterval(I),I=setInterval((function(){t.updateCountDownStr(e.payTimeoutTime)}),1e3));var i=[l.default.TICKETING,l.default.TICKET_REFUNDING,l.default.TICKET_REFUNDING,l.default.TICKET_REFUND_SUCCESS,l.default.MONEY_REFUNDING];return t.timer&&clearTimeout(t.timer),i.indexOf(e.orderStatus)>-1&&(t.timer=setTimeout((function(){t.fetchOrder()}),1e4)),t.setData({isNoData:!1,orderInfo:e,isInit:!1,bannerList:(e.resourceNiche||{}).bannerList||[]},(function(){u&&t.getTicketMachineVoucher(),t.initEpidemicPolicyModal()}))}return Promise.reject(new Error)})).catch((function(){t.setData({isNoData:!0})})));case 17:case"end":return i.stop()}}),a,null,[[6,12]])})))()},getTicketMachineVoucher:function(){var e=this,t=this.data.query;return(0,u.getFingerprint)().then((function(i){return o.default.getTicketMachineVoucher({coachSource:_.APP_SOURCE,entrance:5,fingerprint:i,orderId:t.orderId}).then((function(t){var i=t.activityInfos,a=void 0===i?[]:i;a&&a.length?e.setData({isShowTicketMachineModal:!0,ticketMachineVoucherList:a}):e.isShowFreeOrderModal()}))})).catch((function(){e.isShowFreeOrderModal()}))},closeTicketMachineModal:function(){var e=this;this.setData({isShowTicketMachineModal:!1},(function(){e.isShowFreeOrderModal()}))},isShowFreeOrderModal:function(){var e=this.data.orderInfo||{},t=e.freeOrderAssistInfo&&e.freeOrderAssistInfo.showAssist||!1,i=e.freeOrderAssistInfo&&e.freeOrderAssistInfo.showShare||!1,a=g.getStorageSync("has_open_assist")||!1,r=g.getStorageSync("has_open_win_self")||!1;this.setData({"freeTicketModal.isShow":t&&!a,isShowCouponDialog:i&&!r},(function(){t&&!a&&(n.default.trafficModuleView("b_traffic_iudmb81j_mv"),g.setStorageSync("has_open_assist",!0)),i&&!r&&(n.default.trafficModuleView("b_traffic_493sz08f_mv"),g.setStorageSync("has_open_win_self",!0))}))},hideModalHandler:function(){n.default.trafficModuleClick("b_traffic_4478urqi_mc",{title:"汽车票去分享"}),this.setData(r({},"freeTicketModal.isShow",!1))},closeDialog:function(){this.setData({isShowCouponDialog:!1})},createActivity:function(){o.default.createTask({orderId:this.data.query.orderId,entrance:7})},goShare:function(e){var i=this,a={title:"我在美团汽车票抽免单，快来帮我助力赢好运～",imageUrl:"https://p0.meituan.net/travelcube/4b7bcf47b3cbfb599716429cb98b35bc293092.jpg"},r={title:"我在美团汽车票抽中了免单票款全免，忍不住秀一下～",imageUrl:"https://p1.meituan.net/travelcube/bb22ddba310a7ce1e0378c8f7dfc972e282089.jpg"},o=this.data.query.orderId;return"button"===e.from?(0,c.getUserId)().then((function(c){if(c&&c.userId){if(p.default.context.isMMP){if("boost"===e.target.id||"boost-pop"===e.target.id)return"boost"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"邀请好友"}):n.default.trafficModuleClick("b_traffic_xbvepbch_mc",{button_name:"邀请好友"}),i.createActivity(),t(t({},a),{},{path:"/bus-miniprogram".concat(_.FREE_TICKET_ACTIVITY,"?type=2&userId=").concat(c.userId,"&orderId=").concat(o),appId:_.APP_ID});if("win"===e.target.id||"win-pop"===e.target.id)return"win"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"去分享"}):n.default.trafficModuleClick("b_traffic_l9f7qw19_mc"),t(t({},r),{},{path:"/bus-miniprogram".concat(_.FREE_TICKET_ACTIVITY,"?type=1&userId=").concat(c.userId,"&orderId=").concat(o,"&isWin=true"),appId:_.APP_ID})}if("boost"===e.target.id||"boost-pop"===e.target.id)return"boost"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"邀请好友"}):n.default.trafficModuleClick("b_traffic_xbvepbch_mc",{button_name:"邀请好友"}),i.createActivity(),t(t({},a),{},{path:"".concat(_.FREE_TICKET_ACTIVITY,"?type=2&userId=").concat(c.userId,"&orderId=").concat(o)});if("win"===e.target.id||"win-pop"===e.target.id)return"win"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"去分享"}):n.default.trafficModuleClick("b_traffic_l9f7qw19_mc"),t(t({},r),{},{path:"".concat(_.FREE_TICKET_ACTIVITY,"?type=1&userId=").concat(c.userId,"&orderId=").concat(o,"&isWin=true")})}return{}})):"menu"===e.from?{title:"我正在用美团预订汽车票",path:_.INDEX_URL}:{}},changeRunTimeTips:function(){var e=this.data.isShowRunTimeTips;this.setData({isShowRunTimeTips:!e})},closeRunTimeTips:function(){this.setData({isShowRunTimeTips:!1})}},f.default),b);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/index.js'});require("bus-miniprogram/pages/order-detail/index.js");$gwx72_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_72 || [];
function gz$gwx72_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passenger-page'])
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
Z([3,'display: flex; flex-direction: column;'])
Z([3,'passenger-container'])
Z([3,'takePhoto'])
Z([3,'passenger-container-header-operate'])
Z([3,'passenger-container-header-operate-icon'])
Z([3,'https://p0.meituan.net/travelcube/f264edf27ed33bff960c5af86f094c0c1358.png'])
Z([a,[3,'passenger-container-item '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrName']]],[[6],[[7],[3,'passenger']],[3,'isFocusName']]],[1,'passenger-container-item-active'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isFocusName']],[1,'passenger-container-item-focus'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isErrName']],[1,'passenger-container-item-error'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrName']]],[[6],[[7],[3,'passenger']],[3,'isFocusName']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'passengerName']],[3,'length']],[1,0]])
Z([3,'clearPassengerName'])
Z([3,'passenger-close-image'])
Z([[7],[3,'index']])
Z([3,'https://p0.meituan.net/travelcube/11832d321e2460b861e4efc374d2c02d1800.png@30w_30h_80q'])
Z([a,z[9][1],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isFocusCard']]],[[6],[[7],[3,'passenger']],[3,'isErrCard']]],[1,'passenger-container-item-active'],[1,'']],z[9][3],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isFocusCard']],[1,'passenger-container-item-focus'],[1,'']],z[9][3],[[2,'?:'],[[6],[[7],[3,'passenger']],[3,'isErrCard']],[1,'passenger-container-item-error'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]],[[6],[[7],[3,'passenger']],[3,'isErrCard']]],[[6],[[7],[3,'passenger']],[3,'isFocusCard']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'idNumber']],[3,'length']],[1,0]])
Z([3,'clearIdNumber'])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[7],[3,'passengerId']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_72=true;
var x=['./bus-miniprogram/pages/passenger/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_72_1()
var o85=_n('view')
_rz(z,o85,'class',0,e,s,gg)
var c95=_mz(z,'custom-navigation',['bind:navigateBack',1,'headerData',1],[],e,s,gg)
_(o85,c95)
var o05=_n('view')
_rz(z,o05,'style',3,e,s,gg)
var aB6=_n('ul')
_rz(z,aB6,'class',4,e,s,gg)
var tC6=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var eD6=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(tC6,eD6)
_(aB6,tC6)
var bE6=_n('li')
_rz(z,bE6,'class',9,e,s,gg)
var oF6=_v()
_(bE6,oF6)
if(_oz(z,10,e,s,gg)){oF6.wxVkey=1
}
var xG6=_v()
_(bE6,xG6)
if(_oz(z,11,e,s,gg)){xG6.wxVkey=1
var oH6=_mz(z,'image',['bindtap',12,'class',1,'data-index',2,'src',3],[],e,s,gg)
_(xG6,oH6)
}
oF6.wxXCkey=1
xG6.wxXCkey=1
xG6.wxXCkey=3
_(aB6,bE6)
var fI6=_n('li')
_rz(z,fI6,'class',16,e,s,gg)
var cJ6=_v()
_(fI6,cJ6)
if(_oz(z,17,e,s,gg)){cJ6.wxVkey=1
}
var hK6=_v()
_(fI6,hK6)
if(_oz(z,18,e,s,gg)){hK6.wxVkey=1
var oL6=_mz(z,'image',['bindtap',19,'class',1,'data-index',2,'src',3],[],e,s,gg)
_(hK6,oL6)
}
cJ6.wxXCkey=1
hK6.wxXCkey=1
hK6.wxXCkey=3
_(aB6,fI6)
_(o05,aB6)
var lA6=_v()
_(o05,lA6)
if(_oz(z,23,e,s,gg)){lA6.wxVkey=1
}
lA6.wxXCkey=1
_(o85,o05)
var cM6=_n('meituan-logo')
_(o85,cM6)
_(r,o85)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/passenger/index.wxml'] = [$gwx72_XC_72, './bus-miniprogram/pages/passenger/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/passenger/index.wxml'] = $gwx72_XC_72( './bus-miniprogram/pages/passenger/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/passenger/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/passenger/index.js";define("bus-miniprogram/pages/passenger/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=a(require("../../utils/util")),r=a(require("./passenger-api")),i=require("../../common/route"),u=a(require("../../common/request/upload")),o=a(require("../../utils/page")),d=require("../../config/business"),c=require("../../utils/tools"),g=a(require("../../common/lx")),p=a(require("../../config/env")),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),h=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,m=!0;(0,o.default)({data:{navigationHeight:(0,c.getNavigationHeight)().navigationHeight+6,headerData:{showTitle:!0,title:"",isShowLeftArrow:!0,theme:"#f7f7f7",customBack:!0},type:"",passengerId:"",passenger:[],cWidth:0,cHeight:0},onShow:function(){g.default.trafficPageView("c_traffic_1l0l2jbk")},onHide:function(){g.default.pageDisappear("c_traffic_1l0l2jbk")},onLoad:function(e){(0,c.channelEmit)(this,"buyPageFrom","passenger");var a=Number(e.passengerId),s=a?"编辑乘客":"新增乘客";this.setData({headerData:Object.assign(this.data.headerData,{title:s})});var t=l.getStorageSync("/bus/edit-passenger")||{};switch(e.type){case"EDIT":a!==t.id?this.initPassenger():this.initPassenger(t);break;case"ADD":this.initPassenger();break;case"UPLOAD":this.initPassenger(),this.takePhoto();break;default:this.initPassenger(t)}this.setData({type:e.type,passengerId:a})},initPassenger:function(e){var a={passengerType:1,idType:1,passengerName:"",idNumber:""};e?this.setData({passenger:Object.assign(a,t(t({},e),{},{passengerName:n.default.autoCorrectPassengerName(e.passengerName),idNumber:n.default.autoCorrectPassengerNumber(e.idNumber)}))}):this.setData({passenger:a})},inputHandler:function(a){var t=a.detail.value,n=a.target.dataset.keyname;e="passenger."+n;var r="passengerName"===n?t:this.getIdNumber(t);this.setData(s({},e,r))},focusHandler:function(e){var a=e.target.dataset.keyname,t="passenger."+("passengerName"===a?"isFocusName":"isFocusCard"),n="passenger."+("passengerName"===a?"isErrName":"isErrCard");this.setData(s(s({},t,!0),n,!1))},validate:function(e){var a=e.target.dataset.keyname,t="passenger."+("passengerName"===a?"isFocusName":"isFocusCard"),r="passenger."+("passengerName"===a?"isErrName":"isErrCard"),i=this.data.passenger[a],u=!1;"passengerName"===a?i&&n.default.verifyPassengerName(i)||(u=!0):(!(i=i&&i.replace(/\s+/g,""))||i.length<18||!n.default.test(i,"personId"))&&(u=!0),this.setData(s(s({},t,!1),r,u))},autoCorrection:function(e){var a=this,t="passenger."+e.target.dataset.keyname,r=e.detail.value;r="passengerName"===e.target.dataset.keyname?n.default.autoCorrectPassengerName(r):n.default.autoCorrectPassengerNumber(r),this.setData(s({},t,r),(function(){a.validate(e)}))},blurHandler:function(e){this.autoCorrection(e)},getIdNumber:function(e){return e},clearIdNumber:function(){e="passenger.idNumber",this.setData(s({},e,""))},clearPassengerName:function(){e="passenger.passengerName",this.setData(s({},e,""))},takePhoto:function(){g.default.trafficModuleClick("b_traffic_dqixc9l2_mc");var e=p.default.context.isMMP?this:this.comp,a=this;l.chooseImage({count:1,sourceType:["camera"],_mt:{sceneToken:d.TokenScene.PASSENGER_PAGE_CHOOSE_IMAGE},success:function(t){l.showLoading({title:""}),n.default.compress("passenger-canvas",t.tempFilePaths[0],800,.5,e,a).then((function(e){return(0,u.default)("apiFlight.idCardScan",{filePath:e}).then((function(e){var t=e&&e.data;t&&t.name&&t.idCardNo?a.setData(s(s(s(s(s(s({},"passenger.passengerName",t.name),"passenger.isFocusName",!0),"passenger.isErrName",!1),"passenger.idNumber",a.getIdNumber(t.idCardNo)),"passenger.isFocusCard",!0),"passenger.isErrCard",!1)):l.hideLoading({complete:function(){l.showToast({title:"识别失败，请填写正确的乘车人信息",icon:"none"})}}),l.hideLoading()})).catch((function(){l.hideLoading({complete:function(){l.showToast({title:"请求失败，请稍后重试",icon:"none"})}})}))})).catch((function(){l.hideLoading({complete:function(){l.showToast({title:"图片不支持",icon:"none"})}})}))}})},submitClick:function(){var e=this;if(g.default.trafficModuleClick("b_traffic_4qjn2lhh_mc"),!(this.data.passenger.passengerName&&this.data.passenger.idNumber.replace(/\s+/g,"")&&n.default.verifyPassengerName(this.data.passenger.passengerName)&&n.default.test(this.data.passenger.idNumber.replace(/\s+/g,""),"personId")))return l.showToast({title:"请检查您的乘客信息",icon:"none",duration:2e3});var a=(l.getStorageSync("/bus/passenger-all-list")||[]).find((function(a){return a.idNumber===e.data.passenger.idNumber.replace(/\s+/g,"")}));if(a&&a.id!==this.data.passenger.id)return l.showToast({title:"已存在该乘车人",icon:"none",duration:2e3});var s={idType:1,passengerType:1,passengerName:this.data.passenger.passengerName,idNumber:this.data.passenger.idNumber.replace(/\s+/g,""),credentialsId:this.data.passenger.credentialsId};return Number(this.data.passengerId)?this.updatePassenger(s):this.addPassenger(s),null},updatePassenger:function(e){var a=this;return r.default.updatePassenger({passengerId:this.data.passengerId},e).then((function(e){e&&a.changePassenger(e,a.data.type)}))},addPassenger:function(e){var a=this;return r.default.addPassenger(e).then((function(e){e&&a.changePassenger(e,a.data.type)}))},changePassenger:function(e,a){if(m){m=!1;var s=l.getStorageSync("/bus/passenger-all-list")||[],t=l.getStorageSync("/bus/max-buy-limit")||5,n="操作成功",r=!1;if(("ADD"===a||"UPLOAD"===a)&&e&&e.idNumber){n="添加成功",(l.getStorageSync("/bus/select-passenger-length")||0)>t-1?(r=!0,s.unshift(Object.assign({},e,{isChecked:!1,idNumber:this.getIdNumber(e.idNumber)}))):s.unshift(Object.assign({},e,{isChecked:!0,idNumber:this.getIdNumber(e.idNumber)}))}else{var i=s.findIndex((function(a){return e.id===a.id}));"EDIT"===a?(n="修改成功",e.isChecked=s[i].isChecked,e.contactPassenger=s[i].contactPassenger,e.idNumber=this.getIdNumber(e.idNumber),s.splice(i,1,e)):(n="删除成功",s.splice(i,1))}l.showToast({title:n,icon:"none",duration:2e3}),l.setStorageSync("/bus/passenger-all-list",s),m=!0,(0,c.channelEmit)(this,"buyPageFrom","passengerChange"),setTimeout((function(){l.navigateBack({success:function(){r&&l.showToast({title:"订单限".concat(t,"人，已为您勾选部分乘客"),icon:"none",duration:2e3})}})}),1e3)}},deletePassengerRequest:function(){var e=this;r.default.deletePassenger({passengerId:this.data.passengerId}).then((function(){e.changePassenger(e.data.passenger,"DELETE")}))},deleteClick:function(){var e=this;l.showModal({title:"",content:"确认删除该乘客？",cancelText:"取消",confirmText:"确定",success:function(a){a.confirm&&e.deletePassengerRequest()}})},onShareAppMessage:function(e){return(0,i.onShareAppMessage)(e)},navigateBack:function(){l.navigateBack()}},h);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/passenger/index.js'});require("bus-miniprogram/pages/passenger/index.js");$gwx72_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_73 || [];
function gz$gwx72_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'refundItems']])
Z([[7],[3,'index']])
Z(z[2])
Z([3,'gotoRefundDetail'])
Z([3,'right-container'])
Z([[6],[[7],[3,'item']],[3,'detailUrl']])
Z(z[7])
Z([3,'arrow-right'])
Z([3,'https://p0.meituan.net/travelcube/1c1c96e534adbe44001801f04e1b46391053.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_73=true;
var x=['./bus-miniprogram/pages/refund-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_73_1()
var lO6=_v()
_(r,lO6)
var aP6=function(eR6,tQ6,bS6,gg){
var xU6=_v()
_(bS6,xU6)
if(_oz(z,4,eR6,tQ6,gg)){xU6.wxVkey=1
var oV6=_mz(z,'view',['catchtap',5,'class',1,'data-value',2],[],eR6,tQ6,gg)
var fW6=_v()
_(oV6,fW6)
if(_oz(z,8,eR6,tQ6,gg)){fW6.wxVkey=1
var cX6=_mz(z,'image',['class',9,'src',1],[],eR6,tQ6,gg)
_(fW6,cX6)
}
fW6.wxXCkey=1
fW6.wxXCkey=3
_(xU6,oV6)
}
xU6.wxXCkey=1
xU6.wxXCkey=3
return bS6
}
lO6.wxXCkey=4
_2z(z,2,aP6,e,s,gg,lO6,'item','index','{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/refund-list/index.wxml'] = [$gwx72_XC_73, './bus-miniprogram/pages/refund-list/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/refund-list/index.wxml'] = $gwx72_XC_73( './bus-miniprogram/pages/refund-list/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/refund-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/refund-list/index.js";define("bus-miniprogram/pages/refund-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=t(require("../../utils/page")),n=t(require("./refund-api")),r=require("../../common/account"),u=require("../../common/route"),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{totalAmount:0,totalQuantity:0,refundItems:null,orderId:""},onLoad:function(t){this.setData({orderId:t.orderId})},onShow:function(){var t=this;return(0,r.checkAccount)().then((function(){t.fetchRefundList()}))},fetchRefundList:function(){var t=this;n.default.getRefundList(this.data.orderId).then((function(e){t.setData({totalAmount:e&&e.totalAmount||0,totalQuantity:e&&e.totalQuantity||0,refundItems:e&&e.refundVoList||null})}))},gotoRefundDetail:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).value;e&&(0,u.openPageH5)(e)}},a);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/refund-list/index.js'});require("bus-miniprogram/pages/refund-list/index.js");$gwx72_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_74 || [];
function gz$gwx72_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'station-container fst-root'])
Z([3,'navigateBack'])
Z([3,'back-btn'])
Z([1,true])
Z([a,[3,'top: '],[[2,'+'],[[7],[3,'statusBarHeight']],[1,5]],[3,'px']])
Z([3,'back-btn-image'])
Z([3,'https://p1.meituan.net/travelcube/35c5d006c4f39c44fedb37df0e05ba9b1013.png@36w_36h_80q'])
Z([3,'bottom'])
Z(z[4])
Z([[7],[3,'showDefaultMesage']])
Z([3,'scroll-content'])
Z([3,'true'])
Z([1,false])
Z([[2,'&&'],[[7],[3,'phoneNumbers']],[[6],[[7],[3,'phoneNumbers']],[3,'length']]])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[7],[3,'stationAddress']])
Z(z[14])
Z([[7],[3,'businessHours']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_74=true;
var x=['./bus-miniprogram/pages/station/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_74_1()
var oZ6=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var c16=_mz(z,'view',['catchtap',2,'class',1,'mtHotZone',2,'style',3],[],e,s,gg)
var o26=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(c16,o26)
_(oZ6,c16)
var l36=_mz(z,'view',['class',8,'mtHotZone',1],[],e,s,gg)
var a46=_v()
_(l36,a46)
if(_oz(z,10,e,s,gg)){a46.wxVkey=1
var t56=_mz(z,'scroll-view',['class',11,'scrollY',1,'throttle',2],[],e,s,gg)
var e66=_v()
_(t56,e66)
if(_oz(z,14,e,s,gg)){e66.wxVkey=1
}
e66.wxXCkey=1
_(a46,t56)
}
else{a46.wxVkey=2
var b76=_mz(z,'scroll-view',['class',15,'scrollY',1,'throttle',2],[],e,s,gg)
var o86=_n('view')
var x96=_v()
_(o86,x96)
if(_oz(z,18,e,s,gg)){x96.wxVkey=1
}
var o06=_v()
_(o86,o06)
if(_oz(z,19,e,s,gg)){o06.wxVkey=1
}
var fA7=_v()
_(o86,fA7)
if(_oz(z,20,e,s,gg)){fA7.wxVkey=1
}
x96.wxXCkey=1
o06.wxXCkey=1
fA7.wxXCkey=1
_(b76,o86)
_(a46,b76)
}
a46.wxXCkey=1
a46.wxXCkey=3
a46.wxXCkey=3
_(oZ6,l36)
_(r,oZ6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/station/index.wxml'] = [$gwx72_XC_74, './bus-miniprogram/pages/station/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/station/index.wxml'] = $gwx72_XC_74( './bus-miniprogram/pages/station/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/station/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/station/index.js";define("bus-miniprogram/pages/station/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../utils/util")),i=require("../../common/route"),r=t(require("../../utils/page")),n=require("../../utils/tools"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o="https://p0.meituan.net/travelcube/9474c4fa42d505f8c37be3a1522d7b624777.png",d=/、|，|\/|,|;|；/;(0,r.default)({data:{currentBus:{},departureStation:null,arrivalStation:null,currentStation:null,markers:[],tabIndex:0,isIPX:a.default.isIphoneX(),statusBarHeight:(0,n.getNavigationHeight)().statusBarHeight},onLoad:function(t){var a=t.departureStationInfo,i=t.arrivalStationInfo,r=JSON.parse(decodeURIComponent(a)),n=JSON.parse(decodeURIComponent(i)),s=u.getStorageSync("/bus/current-bus")||{};r&&(r.stationName=r.stationName||s.departureStation),n&&(n.stationName=n.stationName||s.arrivalStation);var l={id:1,iconPath:o,latitude:r.latitude,longitude:r.longitude,width:30,height:36,title:r.stationName};this.setData(e(e({currentBus:s,departureStation:r,arrivalStation:n,markers:[l]},r),{},{currentStation:r})),this.data.phoneNumber&&this.setData({phoneNumbers:this.data.phoneNumber.split(d)})},navigateBack:function(){u.navigateBack()},clickTab:function(t){var a=(t.currentTarget&&t.currentTarget.dataset).value;if(0===Number(a)){var i=this.data.departureStation,r={id:1,iconPath:o,latitude:i.latitude,longitude:i.longitude,width:30,height:36,title:i.stationName};this.setData(e(e({tabIndex:Number(a),markers:[r]},i),{},{currentStation:i,showDefaultMesage:!1}))}else if(this.data.arrivalStation){var n=this.data.arrivalStation,u={id:1,iconPath:o,latitude:n.latitude,longitude:n.longitude,width:30,height:36,title:n.stationName};this.setData(e(e({tabIndex:Number(a),markers:[u]},n),{},{currentStation:n,showDefaultMesage:!1}))}else this.setData({tabIndex:Number(a),showDefaultMesage:!0,stationName:this.data.currentBus.arrivalCity});this.setData({phoneNumbers:this.data.phoneNumber?this.data.phoneNumber.split(d):[]})},call:function(t){var e=(t.currentTarget&&t.currentTarget.dataset).number;u.makePhoneCall({phoneNumber:e||""})},navBtnHandler:function(){(0,i.goNavPage)(this.data.currentStation)}},s);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/station/index.js'});require("bus-miniprogram/pages/station/index.js");$gwx72_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_75 || [];
function gz$gwx72_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canIUseWebView']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_75=true;
var x=['./bus-miniprogram/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_75_1()
var hC7=_v()
_(r,hC7)
if(_oz(z,0,e,s,gg)){hC7.wxVkey=1
}
hC7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/webview/index.wxml'] = [$gwx72_XC_75, './bus-miniprogram/pages/webview/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/webview/index.wxml'] = $gwx72_XC_75( './bus-miniprogram/pages/webview/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/webview/index.js";define("bus-miniprogram/pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../utils/page")),t=require("../../utils/tools"),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,e.default)({data:{url:"",canIUseWebView:!0},onLoad:function(e){this.setData({url:decodeURIComponent(e.webUrl)})},getMessage:function(e){var a=e.detail&&e.detail.data&&e.detail.data[0];(0,t.channelEmit)(this,"getH5Data",a)}},a);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/webview/index.js'});require("bus-miniprogram/pages/webview/index.js");